import { access, readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const workspaceRoot = process.cwd()
const docsRoot = path.join(workspaceRoot, 'docs')
const outputRoot = path.join(docsRoot, '.vitepress', 'dist')
const ignoredDirectories = new Set(['.vitepress', 'node_modules'])

async function collectMarkdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []

  for (const entry of entries) {
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) {
        files.push(...await collectMarkdownFiles(path.join(directory, entry.name)))
      }
      continue
    }

    if (entry.name.endsWith('.md')) {
      files.push(path.join(directory, entry.name))
    }
  }

  return files
}

async function exists(file) {
  try {
    await access(file)
    return true
  } catch {
    return false
  }
}

function routeFromMarkdown(file) {
  const relative = path.relative(docsRoot, file).replaceAll('\\', '/')
  const withoutExtension = relative.replace(/\.md$/i, '')

  if (withoutExtension === 'index') {
    return '/'
  }

  return `/${withoutExtension.replace(/\/index$/i, '')}`
}

function resolveRoute(sourceFile, rawPath) {
  if (!rawPath) {
    return routeFromMarkdown(sourceFile)
  }

  if (rawPath.startsWith('/')) {
    return rawPath
  }

  const sourceRoute = routeFromMarkdown(sourceFile)
  const sourceDirectory = sourceRoute.endsWith('/') ? sourceRoute : path.posix.dirname(sourceRoute)
  return path.posix.resolve(sourceDirectory, rawPath)
}

async function findOutputFile(route) {
  const normalizedRoute = decodeURIComponent(route).replace(/^\/+/, '')
  if (!normalizedRoute) {
    return path.join(outputRoot, 'index.html')
  }

  if (normalizedRoute.endsWith('/')) {
    return path.join(outputRoot, normalizedRoute, 'index.html')
  }

  const withoutMarkdown = normalizedRoute.replace(/\.md$/i, '')
  const htmlFile = path.join(outputRoot, `${withoutMarkdown}.html`)
  if (await exists(htmlFile)) {
    return htmlFile
  }

  return path.join(outputRoot, withoutMarkdown, 'index.html')
}

const markdownFiles = await collectMarkdownFiles(docsRoot)
const failures = []
let checkedAnchors = 0

const sitemapFile = path.join(outputRoot, 'sitemap.xml')
if (!await exists(sitemapFile)) {
  failures.push('构建产物缺少 sitemap.xml')
} else {
  const sitemap = await readFile(sitemapFile, 'utf8')
  if (!sitemap.includes('https://zhaoyunxiong.github.io/zPlayer-Website/')) {
    failures.push('sitemap.xml 未包含官网首页 URL')
  }
  if (!sitemap.includes('https://zhaoyunxiong.github.io/zPlayer-Website/docs/')) {
    failures.push('sitemap.xml 未包含使用文档首页 URL')
  }
}

for (const seoPage of ['index.html', path.join('docs', 'index.html')]) {
  const seoFile = path.join(outputRoot, seoPage)
  if (!await exists(seoFile)) {
    failures.push(`构建产物缺少 SEO 页面 ${seoPage}`)
    continue
  }

  const html = await readFile(seoFile, 'utf8')
  if (!html.includes('rel="canonical"')) {
    failures.push(`${seoPage}: 缺少 canonical URL`)
  }
  if (!html.includes('<meta name="description" content="')) {
    failures.push(`${seoPage}: 缺少页面描述`)
  }
}

// 官网首屏和客户端的“关于”页都依赖这两个固定地址。
const home = await readFile(path.join(outputRoot, 'index.html'), 'utf8')
// 服务端渲染异常时可能只输出部分首页，逐段检查生成结果。
const sections = ['overview', 'playback', 'quality', 'library', 'tracking', 'content-search', 'device-sync', 'recap', 'devices', 'features', 'install']
let lastSection = -1
for (const id of sections) {
  const offset = home.indexOf(`id="${id}"`)
  if (offset <= lastSection) {
    failures.push(`首页缺少板块或顺序不正确 #${id}`)
  } else {
    lastSection = offset
  }
}
for (const platform of ['android', 'ios']) {
  const target = `/docs/getting-started/install#${platform}`
  if (!home.includes(`${target}"`)) {
    failures.push(`首页缺少移动端安装入口 ${target}`)
  }
}

for (const file of markdownFiles) {
  const content = await readFile(file, 'utf8')
  const relativeFile = path.relative(workspaceRoot, file)
  const targets = [
    ...[...content.matchAll(/(?<!!)\[[^\]]+\]\(([^)\s]+)(?:\s+[^)]*)?\)/g)].map(match => match[1]),
    ...[...content.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>/gi)].map(match => match[1])
  ]

  for (const target of targets) {
    if (/^[a-z]+:/i.test(target) || !target.includes('#')) {
      continue
    }

    const hashIndex = target.indexOf('#')
    const rawPath = target.slice(0, hashIndex).split('?', 1)[0]
    const rawAnchor = target.slice(hashIndex + 1)
    if (!rawAnchor) {
      continue
    }

    const route = resolveRoute(file, rawPath)
    const outputFile = await findOutputFile(route)
    if (!await exists(outputFile)) {
      failures.push(`${relativeFile}: 锚点目标页面未生成 ${target}`)
      continue
    }

    const output = await readFile(outputFile, 'utf8')
    let anchor
    try {
      anchor = decodeURIComponent(rawAnchor)
    } catch {
      failures.push(`${relativeFile}: 锚点编码无效 ${target}`)
      continue
    }

    const ids = new Set([...output.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]))
    checkedAnchors += 1
    if (!ids.has(anchor)) {
      failures.push(`${relativeFile}: 构建结果中找不到锚点 ${target}`)
    }
  }
}

if (failures.length > 0) {
  console.error(failures.join('\n'))
  process.exitCode = 1
} else {
  console.log(`构建产物检查通过：${checkedAnchors} 个章节链接、sitemap 和 SEO 元信息均有效。`)
}

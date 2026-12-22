<script setup lang="ts">
import { computed } from 'vue'

interface Release {
  tag_name: string
  prerelease: boolean
  published_at: string
  assets: { name: string; browser_download_url: string; state: string }[]
}

const props = defineProps<{
  platform: 'android' | 'ios'
  releases: Release[] | null
  failed: boolean
}>()

const releasesUrl = 'https://github.com/ZhaoYunxiong/zPlayer-Releases/releases'
const formats = {
  android: { label: 'APK', pattern: /^zPlayer-android-arm64-v[\w.-]+\.apk$/i },
  ios: { label: 'IPA', pattern: /^zPlayer-ios-v[\w.-]+\.ipa$/i }
}
const format = computed(() => formats[props.platform])

// 两个平台可独立发布。保留最新正式版和比它更新的测试版。
const downloads = computed(() => {
  const items = []
  for (const release of props.releases ?? []) {
    const asset = release.assets.find(file =>
      file.state === 'uploaded' && format.value.pattern.test(file.name) &&
      file.browser_download_url.startsWith(releasesUrl + '/download/')
    )
    if (!asset) continue
    const beta = release.prerelease || /[.-](alpha|beta|rc|preview)/i.test(asset.name)
    if (beta && items.length) continue
    items.push({ url: asset.browser_download_url, tag: release.tag_name, beta })
    if (!beta) break
  }
  return items.reverse()
})
</script>

<template>
  <div class="mobile-download">
    <div class="packages" aria-live="polite">
      <a v-for="item in downloads" :key="item.url" class="package" :href="item.url">
        下载 {{ format.label }} · {{ item.tag }}{{ item.beta ? '（测试版）' : '' }}
      </a>
      <span v-if="failed">暂时无法获取版本，请前往 GitHub 查看。</span>
      <span v-else-if="releases && !downloads.length">{{ format.label }} 暂未发布</span>
    </div>
    <a :href="releasesUrl" target="_blank" rel="noopener noreferrer">查看 GitHub Releases ↗</a>
  </div>
</template>

<style scoped>
.mobile-download, .packages {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  align-items: center;
}
.mobile-download {
  margin: 16px 0 20px;
  font-size: 14px;
  color: var(--vp-c-text-2);
}
.packages:empty { display: none; }
.mobile-download .package {
  padding: 9px 16px;
  border-radius: 8px;
  background: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
  font-weight: 600;
  text-decoration: none;
  overflow-wrap: anywhere;
}
.dark .mobile-download .package:first-child {
  color: var(--zplayer-home-panel-strong);
}
.mobile-download .package:hover { background: var(--vp-button-brand-hover-bg); }
.mobile-download .package + .package {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
</style>

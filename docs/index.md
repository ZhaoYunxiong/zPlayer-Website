---
layout: home
titleTemplate: false
description: zPlayer 是面向 Windows、Android 和 iOS 的媒体库与播放器，支持本地文件、NAS、媒体服务器和在线媒体。
hero:
  name: zPlayer
  text: 让播放更智能更优雅
  tagline: 在电脑、手机和电视上，浏览和播放本地文件、NAS 与媒体服务器里的影片。
  image:
    src: /assets/logo.png
    alt: zPlayer Logo
  actions:
    - theme: brand
      text: 下载 Windows 版
      link: https://apps.microsoft.com/detail/9n2p3rq5vxxj?hl=zh-CN&gl=CN
    - theme: alt
      text: 下载 Android 版
      link: /docs/getting-started/install#android
    - theme: alt
      text: 下载 iOS 版
      link: /docs/getting-started/install#ios
    - theme: alt
      text: 开始使用
      link: /docs/
---

<script setup>
import historyScreenshot from './assets/screenshots/history.webp'
</script>

<div class="zplayer-home-landing">
  <section class="zplayer-home-showcase">
    <div class="zplayer-home-showcase-copy">
      <p class="zplayer-home-eyebrow">从播放到媒体管理</p>
      <h2>找到文件，就能开始播放。</h2>
      <p>不管你的电影在硬盘、NAS、媒体服务器，还是来自在线站点，zPlayer 都先让你用熟悉的方式打开，再慢慢整理成自己的媒体库。</p>
      <div class="zplayer-home-actions">
        <a class="zplayer-home-action zplayer-home-action-primary" href="./docs/media/home-management">了解首页管理</a>
        <a class="zplayer-home-action zplayer-home-action-secondary" href="./docs/getting-started/overview">先看看适合哪条路线 <span>→</span></a>
      </div>
      <ul class="zplayer-home-check-list">
        <li>本地、NAS、网络协议和网盘，都可以按目录直接浏览</li>
        <li>Emby、Jellyfin、Plex、飞牛影视、极影视（Beta）、DLNA 等媒体服务器统一连接</li>
        <li>从文件服务开始，也可以继续整理成刮削首页；Windows 与 Android 设备可在局域网配对同步</li>
      </ul>
    </div>
    <div class="zplayer-home-window">
      <img src="./assets/screenshots/home.webp" width="1727" height="1258" decoding="async" fetchpriority="high" alt="zPlayer 首页的媒体推荐、继续观看和媒体库栏目" />
    </div>
  </section>

  <section class="zplayer-home-section zplayer-home-connection">
    <div class="zplayer-home-connection-stage">
      <div class="zplayer-home-connection-copy">
        <p class="zplayer-home-eyebrow">连接管理</p>
        <h2>你的媒体，不必先搬家。</h2>
        <p>连接管理把分散在电脑、NAS、网盘和媒体服务器里的内容，统一放进 zPlayer。你可以按自己的习惯逐个添加，不需要为了使用播放器先重做文件整理。</p>
        <ul class="zplayer-home-check-list">
          <li>来源保存后，回到首页会自动刷新，不需要手动重新导入</li>
          <li>非媒体服务器按真实内容选择分类，避免电影和电视剧混在一起影响刮削</li>
          <li>媒体服务器可以按需选择直连模式或媒体库模式</li>
        </ul>
        <a class="zplayer-home-inline-link" href="./docs/media/file-services">查看连接管理说明 <span>→</span></a>
      </div>
      <div class="zplayer-home-connection-image">
        <img src="./assets/screenshots/connection-management.webp" width="1727" height="1258" loading="lazy" decoding="async" alt="zPlayer 连接管理页面，集中管理本地、NAS 和媒体服务器来源" />
      </div>
    </div>
  </section>

  <section class="zplayer-home-section zplayer-home-file-stage">
    <div class="zplayer-home-feature-stage">
      <div class="zplayer-home-feature-copy">
        <p class="zplayer-home-eyebrow">先按目录找到它</p>
        <h2>文件在哪儿，就从哪儿开始。</h2>
        <p>不想刮削时，直接进入来源、文件夹和季目录浏览；想长期管理时，再把同一个来源交给首页整理。文件服务适合先找到内容，也适合一直保持最直观的目录结构。</p>
        <ul class="zplayer-home-check-list">
          <li>按来源、文件夹和季目录浏览，不需要等待完整刮削</li>
          <li>打开本地文件、NAS 或网络服务中的视频即可播放</li>
          <li>目录结构保持不变，后续也能交给首页继续整理</li>
        </ul>
        <a class="zplayer-home-inline-link" href="./docs/media/file-services">查看文件服务 <span>→</span></a>
      </div>
      <div class="zplayer-home-feature-image">
        <img src="./assets/screenshots/file-service-season.webp" width="1727" height="1258" loading="lazy" decoding="async" alt="zPlayer 文件服务中的季目录和视频文件" />
      </div>
    </div>
  </section>

  <section class="zplayer-home-section zplayer-home-feature-stage">
    <div class="zplayer-home-feature-copy">
      <p class="zplayer-home-eyebrow">属于你的片单</p>
      <h2>把想看的，放进首页。</h2>
      <p>把电影、剧集或音乐按主题整理成自己的片单，首页会把它们作为清晰的栏目展示。周末想看、待追剧集或家庭影院片源，不用每次重新搜索。</p>
      <ul class="zplayer-home-check-list">
        <li>按主题整理电影、剧集和音乐</li>
        <li>片单以海报卡片的形式出现在首页</li>
        <li>与收藏、继续观看分开管理，各自有自己的用途</li>
      </ul>
      <a class="zplayer-home-inline-link" href="./docs/media/home/playlists">了解片单怎么用 <span>→</span></a>
    </div>
    <div class="zplayer-home-feature-image">
      <img src="./assets/screenshots/home-playlist.webp" width="1727" height="1268" loading="lazy" decoding="async" alt="zPlayer 首页中的片单栏目和海报卡片" />
    </div>
  </section>

  <section class="zplayer-home-section zplayer-home-detail-stage">
    <div class="zplayer-home-detail-image">
      <img src="./assets/screenshots/media-detail.webp" width="1727" height="1268" loading="lazy" decoding="async" alt="zPlayer 媒体详情页，展示作品资料、剧集列表和播放入口" />
    </div>
    <div class="zplayer-home-detail-copy">
      <p class="zplayer-home-eyebrow">媒体详情</p>
      <h2>找到作品，也把它看明白。</h2>
        <p>首页负责发现，媒体详情负责确认和处理：从匹配结果、季集和片源，到收藏、片单、元数据、章节与剧情内容，都围绕这一部作品展开。启用 AI 分析后，还可以在这里浏览生成的章节、故事剧情和内容结构，并与播放器右侧的内容结构互通。</p>
      <ul class="zplayer-home-check-list">
        <li>重新匹配或从 TMDB 中选择正确的作品</li>
        <li>按季、集、来源和版本选择要播放的内容</li>
        <li>查看章节剧情，管理收藏、片单和观看状态</li>
        <li>查看 AI 识别的章节、故事剧情和内容结构，快速定位关键片段</li>
      </ul>
      <a class="zplayer-home-inline-link" href="./docs/media/home/media-detail">查看媒体详情说明 <span>→</span></a>
    </div>
  </section>

  <section class="zplayer-home-section zplayer-home-capabilities">
    <div class="zplayer-home-section-heading">
      <p class="zplayer-home-eyebrow">播放器</p>
      <h2>把播放，调成你喜欢的样子。</h2>
      <p>真正每天都会用到的，是那些让你少找几次、少改几次、少记几个位置的小功能。</p>
    </div>
    <div class="zplayer-home-player-stage">
      <div class="zplayer-home-player-copy">
        <p>从快捷键、手势和高能进度条，到字幕、弹幕、画质滤镜和 AI 内容结构，播放器把真正会影响观看体验的东西放在手边。</p>
        <ul class="zplayer-home-check-list">
          <li>用快捷键、手势和高能进度条快速控制播放</li>
          <li>按需加载字幕、翻译、动画、弹幕、滤镜和着色器</li>
          <li>从章节书签、故事剧情和内容搜索直接跳到关键片段</li>
        </ul>
        <a class="zplayer-home-inline-link" href="./docs/player/">看看播放器能做什么 <span>→</span></a>
      </div>
      <div class="zplayer-home-player-image">
        <img src="./assets/screenshots/player.webp" width="1840" height="1035" loading="lazy" decoding="async" alt="zPlayer 播放器界面，显示画面、字幕、弹幕和控制栏" />
      </div>
    </div>
  </section>

  <section class="zplayer-home-section zplayer-home-history-stage">
    <div class="zplayer-home-history-copy">
      <p class="zplayer-home-eyebrow">每次观看，都有迹可循</p>
      <h2>看过的作品，串成自己的时间线。</h2>
      <p>按日期找回每次播放，展开一部作品的完整历程，再翻看一个月或一年的片单。想继续观看时，也能回到当时的文件和进度。</p>
      <ul class="zplayer-home-check-list">
        <li>按作品与季度展开历史，查看和删除某一次播放</li>
        <li>点击统计数字、日期或来源，直接核对对应记录</li>
        <li>本地文件明确匹配媒体库后，沿用对应作品和来源</li>
        <li>观看状态可按需同步到媒体服务器、Bangumi 或 Trakt</li>
      </ul>
      <a class="zplayer-home-inline-link" href="./docs/media/history">查看历史记录使用文档 <span>→</span></a>
    </div>
    <a class="zplayer-home-history-image" v-bind="{ href: historyScreenshot }" target="_blank" rel="noopener" aria-label="查看历史记录界面大图">
      <img src="./assets/screenshots/history.webp" width="1391" height="1127" loading="lazy" decoding="async" alt="zPlayer 历史记录页面，按日期展示作品缩略图、剧集范围、播放次数和观看进度" />
    </a>
    <nav class="zplayer-home-history-guide" aria-label="观看记录功能文档">
      <a class="zplayer-home-history-guide-link" href="./docs/media/history/work-details">
        <span class="zplayer-home-history-guide-number" aria-hidden="true">01</span>
        <div><h3>完整的作品观看历程</h3><p>累计观看、分季进度和每次播放，放在同一部作品的完整历程里。</p><span class="zplayer-home-history-guide-label">作品观看详情 <span aria-hidden="true">→</span></span></div>
      </a>
      <a class="zplayer-home-history-guide-link" href="./docs/media/history/playback-statistics">
        <span class="zplayer-home-history-guide-number" aria-hidden="true">02</span>
        <div><h3>可追溯的观看统计</h3><p>从观看日历、来源和作品排行中了解习惯，点击图表找回具体记录。</p><span class="zplayer-home-history-guide-label">播放统计与作品排行 <span aria-hidden="true">→</span></span></div>
      </a>
      <a class="zplayer-home-history-guide-link" href="./docs/media/history/viewing-recap">
        <span class="zplayer-home-history-guide-number" aria-hidden="true">03</span>
        <div><h3>月度与年度观看回顾</h3><p>按月或按年翻看片单，找回第一次观看、重看、完季与久别续看的节点。</p><span class="zplayer-home-history-guide-label">月度与年度回顾 <span aria-hidden="true">→</span></span></div>
      </a>
    </nav>
  </section>

  <section class="zplayer-home-section zplayer-home-advantages">
    <div class="zplayer-home-section-heading">
      <p class="zplayer-home-eyebrow">为什么选择 zPlayer</p>
      <h2>一款播放器，装下整套媒体能力。</h2>
      <p>从媒体接入、播放控制到 AI 内容理解，把你会用到的能力集中在一个应用里。</p>
    </div>
    <div class="zplayer-home-advantage-grid">
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">📂</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/media/file-services">媒体库管理</a></h3>
        <p>支持本地文件夹、FTP、SFTP、SMB、WebDAV、AList 等多种来源，可按来源单独显示；新增或删除文件后会自动更新。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">☁️</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/media/connections/media-servers">同步媒体服务器</a></h3>
        <p>接入 Emby、Jellyfin、Plex 等媒体服务器，在 Windows 上统一浏览与播放。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🌐</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/media/online-media">在线媒体</a></h3>
        <p>支持浏览和搜索已配置站点，按线路播放；可在首页切到在线库独立视图，在线收藏也会进入首页收藏夹。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🏠</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/media/home-management">首页管理</a></h3>
        <p>把来源中的影视自动识别并匹配海报和资料，支持动态栏目、多级片单、在线栏目与布局调整，新增或删除文件后会自动更新。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🗂️</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/media/home/media-detail">媒体详情</a></h3>
        <p>集中处理 TMDB 匹配、季集、片源、收藏、片单和元数据；支持多平台评分、全剧地图、分季图片与空间景深海报。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">📡</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/tools/casting-and-sharing">投屏与 WebDAV 共享</a></h3>
        <p>支持 DLNA 投屏与接收；可通过 WebDAV 把选中的来源共享给局域网设备，默认只读，下次打开自动恢复。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🧾</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/media/history">播放历史</a></h3>
        <p>按日期查看每次播放，汇总作品的观看历程，按片尾判定已看完，并翻看月度与年度回顾。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🔄</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/sync/device-sync">设备同步</a></h3>
        <p>不用账号和服务器，在同一局域网配对 Windows 与 Android 设备，同步历史、收藏、追剧、书签、票根和首页栏目。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🎬</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/player/engine-and-decoder">智能播放引擎</a></h3>
        <p>兼容多格式音视频，提供高性能解码与硬件加速支持。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">⚡</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/media/home/favorites-and-history#继续观看">快速启动与续播</a></h3>
        <p>直接打开媒体并自动记忆上次播放进度，回来后可以继续观看。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🎞️</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/player/video-quality">画面预设与滤镜</a></h3>
        <p>支持 Anime4K、补帧与色彩增强，呈现更出色的视觉体验。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🔊</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/player/audio">音频控制中心</a></h3>
        <p>EQ 调节、音轨切换、音画同步与音轨提取一应俱全。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🖼️</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/player/subtitles">多字幕系统</a></h3>
        <p>可同时加载多条字幕轨道并叠加弹幕，支持翻译、动画和样式调整。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">📖</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/player/content-modules">书签与笔记系统</a></h3>
        <p>支持 AI 自动生成、章节时间轴标记、缩略图与概要记录；书签和 AI 章节可随设备同步，全剧地图可快速定位片段。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">💡</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/settings/ai">AI 智能助手</a></h3>
        <p>支持媒体摘要生成、问答解析与智能搜索，理解内容更深一层。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🪄</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/settings/ai#视觉模型与多模态">多模态 AI</a></h3>
        <p>结合文本与视觉识别，实现图像理解与语义分析。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🧰</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/tools/media-toolbox">媒体处理工具箱</a></h3>
        <p>集成转码、剪辑、字幕、音轨与画面处理等工具，Windows 和 Android 手机上都能直接使用。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🎟️</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/media/ticket-album">光影票根</a></h3>
        <p>为看完的电影和追完的剧集生成纪念票根，写下观后感、保存留影，并按年份整理年度票根墙。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">📥</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/media/downloads">下载中心</a></h3>
        <p>首页、媒体库和在线库的下载集中到一处，进度、重试和记录一眼看清。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">📱</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/getting-started/android">Android 版</a></h3>
        <p>手机、平板和 Android TV 共用一个安装包，支持触控与遥控器操作，并可与电脑配对同步、离线解锁高级版。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🔐</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/tools/storage-box">隐私与加密播放</a></h3>
        <p>支持登录 PIN，提供加密文件支持与私密空间保护，守护个人媒体安全。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🪄</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/media/online/js-site-generation">AI 生成站点</a></h3>
        <p>给一个站点地址，AI 会抓页面、写 JS 草稿并验证，通过后装进在线库；旧站点失效时也能让它先查再修。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🧭</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/media/discovery">发现与追剧日历</a></h3>
        <p>在发现页逛热门、豆瓣榜单和当季新番并匹配片源；追剧日历集中查看本地、媒体服务器和在线库的排期与片源。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">🎤</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/player/music">动画 MV</a></h3>
        <p>音乐播放器分成动画 MV 和字幕 MV 两种界面。动画 MV 会把歌词、场景和节奏放在一起，听歌更有画面感。</p>
      </article>
      <article class="zplayer-home-advantage">
        <span class="zplayer-home-advantage-icon" aria-hidden="true">✨</span>
        <h3><a class="zplayer-home-advantage-title" href="./docs/media/home/highlights">精彩片段</a></h3>
        <p>把当前集里值得回看的片段剪成 GIF。点一下就从那里开始播，找名场面不用拖进度条。</p>
      </article>
    </div>
  </section>

  <section class="zplayer-home-final-cta">
    <div>
      <p class="zplayer-home-eyebrow">准备好就开始</p>
      <h2>先打开一部媒体，再慢慢把它变成你的首页。</h2>
      <p>第一次使用不需要先配置复杂选项，从一部视频或一个文件夹开始，就能逐步找到适合自己的方式。</p>
    </div>
    <div class="zplayer-home-final-actions">
      <a class="zplayer-home-action zplayer-home-action-light" href="./docs/getting-started/install">下载与安装 <span>→</span></a>
      <a class="zplayer-home-action zplayer-home-action-light" href="./docs/">阅读使用文档 <span>→</span></a>
    </div>
  </section>

  <section class="zplayer-home-feedback">
    <div>
      <p class="zplayer-home-eyebrow">需要帮助？</p>
      <h2>遇到问题，直接告诉我。</h2>
      <p>Bug、功能建议或使用中的疑问，都可以通过邮箱或 GitHub 反馈中心联系开发者。</p>
    </div>
    <div class="zplayer-home-feedback-links">
      <a href="mailto:panda8833657@live.com">
        <span>邮件联系</span>
        <strong>panda8833657@live.com</strong>
      </a>
      <a href="https://github.com/ZhaoYunxiong/zPlayer-Support" target="_blank" rel="noreferrer">
        <span>GitHub 反馈中心</span>
        <strong>提交 Bug 或功能建议 <b>↗</b></strong>
      </a>
    </div>
  </section>
</div>

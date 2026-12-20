# 媒体库总览

zPlayer 的媒体内容管理分为几个相互配合的入口：

| 部分 | 重点 | 适合的场景 |
| --- | --- | --- |
| [文件服务](/docs/media/file-services) | 连接、目录、文件和来源；可按来源单独切换显示 | 已经有本地或远程媒体文件 |
| [首页管理](/docs/media/home-management) | 扫描、匹配海报和资料、首页栏目 | 想用海报墙和栏目管理媒体 |
| [发现](/docs/media/discovery) | 热门、豆瓣榜单、当季新番与片源匹配 | 想逛新内容，并把作品接到已有来源 |
| [在线媒体](/docs/media/online-media) | 站点、搜索、线路和片源 | 直接从在线服务查找和播放 |
| [追剧日历](/docs/media/tracking-calendar) | 本地、媒体服务器和在线库的排期、片源与进度 | 追正在更新的剧集 |
| [历史记录](/docs/media/history) | 单次播放、[作品观看详情](/docs/media/history/work-details)、[播放统计](/docs/media/history/playback-statistics)与[观看回顾](/docs/media/history/viewing-recap) | 按时间找回播放，查看作品历程或月度、年度片单 |
| [光影票根](/docs/media/ticket-album) | 为看完的电影和追完的剧集生成纪念票根、观后感和留影 | 收藏观影纪念、导出年度票根墙 |
| [下载中心](/docs/media/downloads) | 首页、媒体库和在线库发起的下载任务 | 把想留在本地的内容保存下来，并统一查看进度 |

推荐流程是：先添加一个文件服务并验证播放，再决定是否开启首页管理；在线媒体可以独立配置，不必依赖本地媒体库。Windows 和 Android 版都可以使用以上入口，两端可以通过[设备同步](/docs/sync/device-sync)共享观看数据。

## 内容如何流转

文件服务或在线媒体提供可播放内容，首页管理负责整理媒体信息，播放器负责实际播放，历史记录则保存已经发生的播放足迹。媒体详情是这些入口之间的连接点：它既能展示整理后的信息，也能选择剧集、版本和片源并开始播放。

有对应历史的作品，可以从媒体详情点击“观看历史”进入作品观看详情，再从“作品详情”返回媒体资料。播放统计和观看回顾也能进入同一部作品的观看记录。看完的作品还可以在媒体详情或光影票根中查看对应的票根。

## 按来源直接开始

- 电脑硬盘、移动硬盘、FTP、SFTP、SMB、WebDAV、AList 或 OpenList：[本地与网络文件服务](/docs/media/connections/local-and-network)
- S3、Google Drive、OneDrive、Dropbox 等：[云盘与对象存储](/docs/media/connections/cloud-and-object-storage)
- Emby、Jellyfin、Plex、飞牛影视、极影视或 DLNA：[媒体服务器](/docs/media/connections/media-servers)
- Maccms、JS 爬虫或 IPTV：[在线站点类型](/docs/media/online/site-types)
- 在手机上使用：[安卓版使用指南](/docs/getting-started/android)

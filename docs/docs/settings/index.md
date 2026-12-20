# 设置参考：遇到需要时再来查

设置页不是安装完成后必须逐项改完的“任务清单”。zPlayer 的默认值已经可以开始播放；这份索引的作用是：当你想改变某个习惯，或者遇到黑屏、卡顿、字幕遮挡之类的问题时，帮你找到对应选项。

实际使用流程请优先阅读[媒体库](/docs/media/)、[播放器](/docs/player/)和[同步](/docs/sync/)。设置页只回答两个问题：**这个选项影响什么**，以及**什么情况下值得改**。

## 软件里的设置入口，对应到哪里？

软件左侧的设置导航按功能拆成多个页面，下面将关联度高的项目合并说明；导航底部提供“回到主页”，可以直接退出设置中心并回到首页：

| 软件设置入口 | 文档对应页面 | 主要解决什么问题 |
| --- | --- | --- |
| 账户 | [账户、网络与其他](/docs/settings/account-and-network)、[内购解锁](/docs/getting-started/unlock) | 本机账户、PIN、高级设置开关、网络代理、备份恢复和安卓离线授权 |
| AI | [AI 模型与内容理解](/docs/settings/ai)、[AI 对话与 Agent](/docs/settings/ai-chat) | 对话、工具调用、思考强度、上下文、视觉、嵌入和语义搜索 |
| 首页（含子页面） | [首页设置](/docs/settings/home) | 首页栏目与推荐、剧集详情、媒体搜索、观看记录与同步、票根设置、媒体刮削 |
| 主题 | [主题与外观](/docs/settings/appearance) | 明暗主题和主题颜色 |
| 文件夹、列表 | [文件夹与列表](/docs/settings/folders-and-lists) | 浏览路径、文件过滤、网格卡片、排序和缩略图 |
| 解码与画质、播放控制 | [播放、解码与画质](/docs/settings/playback) | 播放内核、HDR 与音频输出、缓存与网络、画质增强、画面比例、裁剪黑边、参数滑块、手势和快捷键 |
| 音频 | [音频与均衡器](/docs/player/audio) | 音轨、音频输出和均衡器；音乐播放界面见[音乐播放器](/docs/player/music) |
| 字幕 | [字幕设置](/docs/settings/subtitles)、[字幕使用指南](/docs/player/subtitles) | 字幕引擎、样式、翻译、动画和轨道 |
| 弹幕 | [弹幕设置](/docs/settings/danmaku)、[弹幕使用指南](/docs/player/danmaku) | 弹幕加载、显示范围、密度和性能 |
| 在线库、媒体服务器 | [在线服务](/docs/settings/online-services)、[在线媒体](/docs/media/online-media)、[AI 生成与修复 JS 站点](/docs/media/online/js-site-generation)、[媒体服务器连接](/docs/media/connections/media-servers)、[投屏与 WebDAV 共享](/docs/tools/casting-and-sharing) | 在线浏览、站点生成、外部来源、WebDAV 共享、防火墙与服务器行为 |
| 投屏 | [投屏与 WebDAV 共享](/docs/tools/casting-and-sharing) | DLNA 投屏/接收、设备名称和自动播放询问 |
| 模块 | [模块与启动页](/docs/settings/modules) | 导航入口和启动默认页面（含光影票根、设备同步等） |
| Whisper | [Whisper AI 字幕](/docs/player/whisper) | 本机模型、实时识别和翻译（Android 暂不支持） |
| 其它 | [账户、网络与其他](/docs/settings/account-and-network) | 网络代理、配置路径、缓存清理、软件数据备份与恢复 |
| 调试 | [调试与日志](/docs/settings/debug) | 日志级别、日志目录和问题反馈 |

左侧主导航中的“设备同步”和“光影票根”不是设置页，但同样可以从“设置 → 模块”开关入口，详见[设备同步](/docs/sync/device-sync)和[光影票根](/docs/media/ticket-album)。

## 按需求找设置

| 你想解决的问题 | 先看哪里 |
| --- | --- |
| 想让首页打开就显示刮削后的海报墙 | [首页管理](/docs/media/home-management)，再看[首页设置](/docs/settings/home) |
| 想改快进幅度、自动全屏、下一集提示 | [播放、解码与画质](/docs/settings/playback) |
| 黑屏、花屏、CPU/GPU 占用很高 | [播放失败、黑屏、卡顿](/docs/troubleshooting/playback) |
| 想调动漫着色器、补帧滤镜或画面比例 | [画质与滤镜](/docs/player/video-quality) |
| 想同步 Bangumi、Trakt、媒体服务器或局域网设备 | [同步](/docs/sync/)，设备之间同步看[设备同步](/docs/sync/device-sync) |
| TMDB 匹配错、海报和剧集信息不对 | [TMDB 与元数据](/docs/media/home/metadata) |
| 想保存网络直播或 M3U 播放列表 | [流媒体链接](/docs/tools/streaming) |
| 想转码、剪辑、提取音轨或字幕 | [媒体处理工具箱](/docs/tools/media-toolbox) |
| 想快速搜功能、设置项或工具箱工具 | [命令面板](/docs/tools/command-palette) |
| 想导入徽章库或调整徽章显示 | [媒体徽章](/docs/player/media-badges) |
| 想切换动画 MV 和字幕 MV | [音乐播放器](/docs/player/music) |
| 想管理观影纪念票根 | [光影票根](/docs/media/ticket-album) |
| 想连接局域网并排查防火墙 | [投屏与 WebDAV 共享](/docs/tools/casting-and-sharing) |

## 调整设置时的三个习惯

1. **没有问题就先用默认值。** 播放内核、硬件解码和渲染选项互相影响，不需要为了“看起来更专业”全部改一遍。
2. **一次只改一项。** 改完重新打开同一部媒体，才能知道变化来自哪个设置。
3. **记住原来的值。** 如果画面变卡、声音异常或播放器打不开，先恢复刚改的选项，再按[故障排查](/docs/troubleshooting/)处理。

部分播放器设置会在下一次打开媒体或重新加载播放器后完全生效。如果当前视频没有变化，可以停止播放后重新打开，不必反复切换同一个开关。

---
description: 下载 Windows、Android 和 iOS 版 zPlayer。查看 ARM64 APK 安装要求、iPhone 和 iPad 的 Sideloadly 签名步骤，以及如何更新和续签。
---

<script setup>
import { onMounted, ref } from 'vue'
import MobileDownload from '../../.vitepress/theme/MobileDownload.vue'

const releases = ref(null)
const failed = ref(false)

onMounted(async () => {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  try {
    const response = await fetch('https://api.github.com/repos/ZhaoYunxiong/zPlayer-Releases/releases?per_page=100', {
      signal: controller.signal
    })
    if (!response.ok) throw new Error(String(response.status))
    const data = await response.json()
    releases.value = data.filter(item => !item.draft && item.published_at)
      .sort((a, b) => b.published_at.localeCompare(a.published_at))
  } catch {
    failed.value = true
  } finally {
    clearTimeout(timer)
  }
})
</script>

# 下载、安装与更新

[Windows 商店版](#windows) · [Android APK](#android) · [iPhone 和 iPad 安装指南](#ios)

## Windows {#windows}

[从 Microsoft Store 下载 zPlayer](https://apps.microsoft.com/detail/9n2p3rq5vxxj?hl=zh-CN&gl=CN)，选择“获取”或“安装”。完成后从开始菜单打开 zPlayer，按[首次启动指南](/docs/getting-started/first-launch)添加媒体。使用购买时的 Microsoft 账户可[恢复授权](/docs/getting-started/unlock)。

## Android {#android}

**Android 7.0 及以上，64 位 ARM 系统（arm64-v8a）。** 手机、平板和 Android TV 共用一个 APK。部分电视盒子虽然采用 64 位处理器，但只运行 32 位系统，无法安装此版本。

<MobileDownload platform="android" :releases="releases" :failed="failed" />

1. 用设备下载 APK，或从电脑复制到设备。进入 GitHub 后，在对应版本的 **Assets** 中选择文件名包含 `android-arm64` 的 `.apk`。
2. 打开 APK。如果系统拦截安装，确认文件来自上方官方仓库，再按提示允许当前浏览器或文件管理器安装应用。装完后可以关闭这项权限。
3. 打开 zPlayer，选择播放视频、创建媒体库或从其他设备同步。按文件夹扫描影片和读取外挂字幕时，请按提示授予文件访问权限。

::: warning 装过早期调试包？
如果系统提示签名冲突，请先备份媒体库、设置和本地数据，再卸载旧调试包并安装新版。卸载会清除应用数据。使用同一正式签名的版本通常可以直接覆盖更新。
:::

继续阅读[安卓版使用指南](/docs/getting-started/android)和[安卓版离线授权](/docs/getting-started/unlock#安卓版离线授权)。

## iPhone 和 iPad {#ios}

**iOS 15 或 iPadOS 15 及以上。** 当前采用未签名的 IPA，需要一台 Windows 电脑或 Mac、数据线和自己的 Apple 账户。在手机浏览器里点开 IPA 无法直接安装。

<MobileDownload platform="ios" :releases="releases" :failed="failed" />

### 用 Sideloadly 安装

1. 在电脑上从 [Sideloadly 官网](https://sideloadly.io/)下载安装工具，按官网提示准备所需组件。
2. 下载 zPlayer 的 `.ipa` 文件。如果从 GitHub 下载，展开对应版本的 **Assets**，选择文件名包含 `ios` 的 IPA。
3. 用数据线连接并解锁 iPhone 或 iPad。如有提示，在设备上选择“信任”这台电脑。
4. 打开 Sideloadly，选中设备，把 IPA 拖入窗口。输入自己的 Apple 账户，点击 **Start**，按提示完成验证，等待安装完成。请勿将密码或验证码发给他人。
5. 首次打开时，如果系统提示开发者未受信任，请进入“设置 → 通用 → VPN 与设备管理”，确认是自己的开发者账户后再信任。
6. 在 iOS 16 或 iPadOS 16 及以上系统，按提示进入“设置 → 隐私与安全性 → 开发者模式”，开启后重启并确认。回到主屏幕打开 zPlayer。

### 续签与更新

免费 Apple 账户签名通常有效 **7 天**。到期前可用 Sideloadly 的自动刷新功能，或连接电脑重新签名。若应用突然无法打开，先用原账户重新签名安装，避免直接删除应用导致本地数据丢失。

## 更新软件

- **Windows** 在 Microsoft Store 的“库”中检查更新。
- **Android** 下载新版本 APK，使用相同签名覆盖安装。
- **iOS 和 iPadOS** 下载新 IPA，用原 Apple 账户和相同的应用标识重新安装。续签原来的 IPA 不会自动升级 zPlayer。

移动端的历史版本和更新说明见 [zPlayer 官方发布仓库](https://github.com/ZhaoYunxiong/zPlayer-Releases/releases)。测试版可能存在兼容性问题，更新前建议先备份重要数据。

## 安装遇到问题

- **Windows 商店无法下载**　确认商店能安装其他应用，再重新打开 zPlayer 商店页。
- **Android 中文显示为方框**　请升级到内置中文字体的较新版本。文件权限、扫码配对和局域网连接问题见[安卓版常见问题](/docs/getting-started/android#常见问题)。
- **Sideloadly 找不到设备**　先解锁设备并确认信任电脑，检查数据线能否传输数据，再重新连接。

仍然无法安装时，请在[获取帮助](/support)中提供设备型号、系统版本、zPlayer 版本和错误提示。

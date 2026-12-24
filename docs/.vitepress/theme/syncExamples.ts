import interstellar from '../../assets/welcome/Interstellar.jpg'
import ocean from '../../assets/welcome/Ocean0.jpg'
import reef from '../../assets/welcome/Ocean1.jpg'
import inception from '../../assets/welcome/Inception.jpg'
import ticket from './evening.svg'
import frame from './demo-frame.webp'

// 每台设备可分别选择接收的六类内容。媒体来源由用户单独导入。
export const syncExamples = [
  {
    label: '收藏夹', detail: '影片、剧集与演员', sample: '星际穿越', image: interstellar,
    icon: 'M20.5 5.5a5.5 5.5 0 0 0-8 0L12 6l-.5-.5a5.5 5.5 0 0 0-8 8L12 22l8.5-8.5a5.5 5.5 0 0 0 0-8Z'
  },
  {
    label: '追剧订阅', detail: '加入或取消追剧', sample: '深蓝之境 · 第 1 季', image: ocean,
    icon: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M10 13l5 2.6-5 2.6Z'
  },
  {
    label: '媒体书签', detail: '书签、AI 章节与截图', sample: '珊瑚家园 · 08:16', image: reef,
    icon: 'M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4-7 4ZM9 8h6'
  },
  {
    label: '首页栏目', detail: '栏目排序与自定义片单', sample: '科幻之夜', image: inception,
    icon: 'M3 4h18v6H3zM3 14h7v6H3zM14 14h7v6h-7z'
  },
  {
    label: '光影票根', detail: '纪念票面与留影', sample: '夏夜来信 · 初次观影', image: ticket,
    icon: 'M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6ZM15 5v2m0 4v2m0 4v2'
  },
  {
    label: '播放历史', detail: '本地观看记录与进度', sample: '第 12 集 · 13:41', image: frame,
    icon: 'M3 10a9 9 0 1 1 2.2 8M3 4v6h6M12 7v5l3 2'
  }
]

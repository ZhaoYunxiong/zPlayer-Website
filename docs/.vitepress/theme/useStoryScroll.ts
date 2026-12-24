import { onMounted, onUnmounted, ref } from 'vue'
import type { Ref } from 'vue'

// 使用原生滚动。仅在章节接近窗口时读取布局，进度与 CSS 的 sticky 行程一致。
export function useStoryScroll(host: Ref<HTMLElement | undefined>, update?: (progress: number) => void) {
  const reduced = ref(false)
  const visible = ref(false)
  let motion: MediaQueryList
  let observer: IntersectionObserver | undefined
  let resize: ResizeObserver | undefined
  let frame = 0
  let near = false

  function measure() {
    frame = 0
    const el = host.value
    if (!el || !near || document.hidden) return
    const bounds = el.getBoundingClientRect()
    const shown = Math.min(bounds.bottom, innerHeight) - Math.max(bounds.top, 0)
    visible.value = shown > Math.min(bounds.height, innerHeight) * .32
    if (!update || reduced.value) return
    const stage = el.firstElementChild as HTMLElement
    const travel = el.offsetHeight - stage.offsetHeight
    const style = getComputedStyle(stage)
    if (style.position === 'sticky' && travel > 1) {
      update(Math.max(0, Math.min(1, (parseFloat(style.top) - bounds.top) / travel)))
    }
  }
  function schedule() {
    if (!frame && near) frame = requestAnimationFrame(measure)
  }
  function preference() {
    reduced.value = motion.matches
    if (document.hidden) visible.value = false
    schedule()
  }

  onMounted(() => {
    motion = matchMedia('(prefers-reduced-motion: reduce)')
    preference()
    motion.addEventListener('change', preference)
    document.addEventListener('visibilitychange', preference)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    if ('ResizeObserver' in window) {
      resize = new ResizeObserver(schedule)
      resize.observe(host.value!)
    }
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        near = entry.isIntersecting
        if (!near) visible.value = false
        schedule()
      }, { rootMargin: '120px' })
      observer.observe(host.value!)
    } else {
      near = true
      schedule()
    }
  })
  onUnmounted(() => {
    cancelAnimationFrame(frame)
    resize?.disconnect()
    observer?.disconnect()
    motion?.removeEventListener('change', preference)
    document.removeEventListener('visibilitychange', preference)
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
  })
  return { reduced, visible }
}

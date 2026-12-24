<script setup lang="ts">
import { ref } from 'vue'
import SourceFlow from './SourceFlow.vue'
import { useStoryScroll } from './useStoryScroll'
import { withBase } from 'vitepress'
import mountain from '../../assets/welcome/Mountain.webp'
import coast from '../../assets/welcome/Coast.webp'
import frame from './demo-frame.webp'
import inception from '../../assets/welcome/Inception.jpg'
import interstellar from '../../assets/welcome/Interstellar.jpg'
import gravity from '../../assets/welcome/Gravity.jpg'
import ocean from '../../assets/welcome/Ocean0.jpg'
import reef from '../../assets/welcome/Ocean1.jpg'
import shoal from '../../assets/welcome/Ocean2.jpg'
import turtle from '../../assets/welcome/Ocean3.jpg'

const steps = [
  {
    name: '按目录看', scene: 'files',
    text: '影片留在原来的文件夹里。打开本地硬盘或 NAS，按熟悉的目录找到文件，直接播放。',
    path: 'file-services', link: '浏览文件与连接'
  },
  {
    name: '自动识别', scene: 'wall',
    text: '自动匹配片名、年份和海报，把同一部剧的单集归到一起。新片出现在「最近添加」，没看完的留在「继续观看」。',
    path: 'home/scraping', link: '了解自动识别'
  },
  {
    name: '媒体详情', scene: 'detail',
    text: '每一集的精彩片段，提前一睹为快。喜欢哪一幕，就从哪一幕开始看。',
    path: 'home/highlights', link: '了解精彩片段'
  },
  {
    name: '动态栏目', scene: 'collection',
    text: '给自己留一栏「科幻之夜」。新片自动加入，看过的电影悄悄退场。',
    path: 'home/layout#dynamic-columns', link: '创建动态栏目'
  }
]

// 与客户端欢迎页共用海报。文件行和海报墙使用同一组元素，切换时保留位置关系。
const media = [
  { title: '盗梦空间', year: '2010', file: 'Inception.2010.1080p.mkv', poster: inception, score: '8.4', tint: '#264655' },
  { title: '星际穿越', year: '2014', file: 'Interstellar.2014.4K.mp4', poster: interstellar, score: '8.5', tint: '#473441' },
  { title: '地心引力', year: '2013', file: 'Gravity.2013.BluRay.mkv', poster: gravity, score: '7.2', tint: '#303b57' },
  { title: '深蓝之境', year: '第 1 季', file: 'Deep.Blue.S01E01–03.mkv', poster: ocean, score: '9.1', tint: '#094c63' }
]
const recent = [
  { title: '山巅之上', note: '余下 26 分钟', image: mountain, progress: '68%', tint: '#403f5a' },
  { title: '邻家的天使同学', note: '第 2 季 · 第 12 集', image: frame, progress: '45%', tint: '#824d54' },
  { title: '日落海岸', note: '余下 42 分钟', image: coast, progress: '24%', tint: '#874b29' }
]
const episodes = [
  { title: '珊瑚家园', image: reef, score: '9.0', duration: '00:48:12' },
  { title: '蓝色洋流', image: shoal, score: '9.2', duration: '00:51:08' },
  { title: '远洋旅途', image: turtle, score: '9.1', duration: '00:46:35' }
]

const tour = ref<HTMLElement>()
const active = ref(0)
const paused = ref(false)
const staticPreview = ref(false)
let lastStep = -1
const { reduced, visible } = useStoryScroll(tour, progress => {
  const index = Math.min(3, Math.floor(progress * 4))
  // 在每段的边界切换。停下来时恢复原有自动演示，手动选择也不会被同一段抢回。
  if (index !== lastStep && !paused.value) selectStep(index)
  lastStep = index
})

function selectStep(index: number) {
  if (index === active.value) return
  active.value = index
  // 手动切换已暂停的演示时，直接展示新页面，避免停在透明的入场帧。
  staticPreview.value = paused.value
}

</script>

<template>
  <section id="library" class="library-track">
    <SourceFlow />
    <div ref="tour" class="tour-scroll">
    <div class="zp-tour zp-width"
    :class="{ running: visible && !paused && !reduced, staticPreview, reduced }">
    <div class="tour-copy">
      <p class="zp-label">私人媒体库</p>
      <h2>让收藏，<br>井然有序。</h2>
      <p>从本地硬盘到家里的 NAS，把散落的影片整理成自己的海报墙。</p>
      <div class="modes" role="group" aria-label="私人媒体库演示">
        <button v-for="(step, index) in steps" :key="step.scene" type="button"
          :aria-pressed="index === active" @click="selectStep(index)">
          {{ step.name }}
          <span v-if="active === index" class="elapsed"
            @animationend.self="selectStep((active + 1) % steps.length)"></span>
        </button>
        <button v-if="!reduced" type="button" class="autoplay" :aria-label="paused ? '继续轮播' : '暂停轮播'" @click="paused = !paused">
          <svg viewBox="0 0 20 20" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path :d="paused ? 'M5 3 17 10 5 17Z' : 'M4 3h4v14H4zM12 3h4v14h-4z'"/>
          </svg>
        </button>
      </div>
      <div :key="active" class="caption">
        <p>{{ steps[active].text }}</p>
        <a :href="withBase('/docs/media/' + steps[active].path)" class="zp-link">{{ steps[active].link }}</a>
      </div>
    </div>
    <div class="tour-screen" :data-scene="steps[active].scene" aria-hidden="true">
      <div class="canvas">
        <div class="directory">
          <header>
            <svg viewBox="0 0 26 21"><path fill="#f1a31b" d="M0 3Q0 0 3 0h6l3 3h11q3 0 3 3v12q0 3-3 3H3q-3 0-3-3Z"/><rect width="26" height="16" y="5" rx="3" fill="#ffc448"/></svg>
            我的影片
          </header>
          <div v-for="(item, i) in media" :key="item.file" class="file" :style="{ '--i': i }">
            <svg class="file-icon" viewBox="0 0 28 34">
              <path d="M0 4Q0 0 4 0H18L28 10V30Q28 34 24 34H4Q0 34 0 30Z" fill="#3677f2"/>
              <path d="M18 0V7Q18 10 21 10H28" fill="#abcfff"/>
              <path d="M10 13 20 19 10 25Z" fill="white"/>
            </svg>
            <span>{{ item.file }}<b>{{ item.title }} · {{ item.year }}</b></span>
            <i></i>
          </div>
          <div class="scanner"></div>
        </div>
        <div class="wall">
          <div class="row-title">最近添加 <span>›</span><i>‹　 ›</i></div>
          <div class="resume">
            <div class="row-title">继续观看 <span>›</span><i>‹　 ›</i></div>
            <div class="recent">
              <div v-for="item in recent" :key="item.title" :style="{ '--tint': item.tint, '--progress': item.progress }">
                <img :src="item.image" alt="">
                <span>{{ item.title }}</span><small>{{ item.note }}</small>
              </div>
            </div>
          </div>
        </div>
        <div class="detail">
          <div class="backdrop"></div>
          <div class="info">
            <strong>深蓝之境</strong>
            <div class="metadata"><span>★ 9.1</span>2024 · 纪录片 · 1 季 · 3 集 <span>4K</span></div>
            <b>第 2 集 · 蓝色洋流</b>
            <p>成群的银色小鱼穿过珊瑚礁。跟随它们的迁徙路线，看看洋流怎样把相隔千里的海域连在一起。</p>
            <div class="progress">全剧进度<i></i>1 / 3</div>
            <div class="actions">
              <span>▷　播放 第 1 季 第 2 集　⌄</span>
              <span><svg viewBox="0 0 24 24"><path d="M3 5h13v14H3zM16 10l5-3v10l-5-3"/></svg></span>
              <span>♥</span><span>⇄</span><span>···</span>
            </div>
          </div>
          <div class="season highlights">
            <div class="season-title"><b>精彩</b><small>第 2 集 · 蓝色洋流</small></div>
            <div class="episodes">
              <div v-for="(clip,i) in ['迁徙的开始','穿过珊瑚礁','随洋流远行']" :key="clip" class="episode">
                <div class="still"><img :src="[shoal,reef,turtle][i]" alt=""><small>{{ ['00:03:18','00:18:46','00:32:15'][i] }}</small></div>
                <b>{{ clip }}</b>
              </div>
            </div>
          </div>
          <div class="season episode-list">
            <div class="season-title"><b>剧集</b><small>来源：NAS　 共 3 集</small><span>第 1 季　⌄</span><span>···</span> ‹　› </div>
            <div class="episodes">
              <div v-for="(episode, i) in episodes" :key="episode.title" class="episode" :style="{ '--i': i }">
                <div class="still">
                  <img :src="episode.image" alt="">
                  <span class="score">★ {{ episode.score }}</span><i>✓</i>
                  <small>{{ episode.duration }}</small><em>♥</em>
                  <span v-if="i === 1" class="play-mark">▷</span>
                </div>
                <b>{{ i + 1 }}. {{ episode.title }}</b>
              </div>
            </div>
          </div>
        </div>
        <div class="collection-heading">
          <header>科幻之夜</header>
          <span>科幻电影</span><span>未观看</span>
        </div>
        <div v-for="(item, i) in media" :key="item.title" class="cover"
          :class="{ series: i === 3, finished: i === 1 }" :style="{ '--i': i, '--tint': item.tint }">
          <img :src="item.poster" alt="">
          <span class="score">★ {{ item.score }}</span>
          <span v-if="i === 3" class="unseen">2</span>
          <span v-if="active === 3 && i === 1" class="watched">✓ 已看完</span>
          <div class="legend"><b>{{ item.title }}</b>{{ item.year }}<em>{{ i === 1 || i === 3 ? '♥' : '♡' }}</em></div>
        </div>
      </div>
    </div>
    </div>
    </div>
  </section>
</template>

<style scoped>
.zp-tour {
  display: grid;
  grid-template-columns: 58% 37%;
  justify-content: space-between;
  align-items: center;

  padding-block: clamp(72px, 8vw, 128px);
  --ease: cubic-bezier(.22,.75,.18,1);
}
@media (min-width: 961px) and (min-height: 650px) and (prefers-reduced-motion: no-preference) {
  .tour-scroll { min-height: calc(208svh - 65px); }
  .zp-tour {
    position: sticky;
    top: 65px;
    height: calc(100svh - 65px);
    padding-block: 0;
  }
  .tour-screen { max-width: calc((100svh - 150px) * 1.28); justify-self: center; }
}
.modes {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--line);
  margin: 18px 0;
}
.modes button {
  position: relative;
  min-height: 48px;
  color: var(--muted);
  font-size: clamp(13px, 1.1vw, 17px);
  font-weight: 600;
}
.modes button[aria-pressed=true], .modes button:hover { color: var(--vp-c-brand-1); }
.autoplay { width: 28px; display: grid; place-items: center; }
/* 同一条进度动画负责换页和计时。暂停、离屏后原地续播。 */
.elapsed {
  position: absolute;
  inset: auto 0 -1px;
  height: 3px;
  background: linear-gradient(currentColor 0 0) left / 100% 100% no-repeat, var(--line);
  animation: advance 5s linear;
}
@keyframes advance { from { background-size: 0% 100%, auto; } to { background-size: 100% 100%, auto; } }
.caption { animation: intro .45s var(--ease); }
.caption p { min-height: 5.55em; }
.caption .zp-link { margin-top: 4px; }
.tour-screen {
  grid-area: 1 / 1;
  width: 100%;
  container-type: inline-size;
}
.canvas {
  position: relative;
  aspect-ratio: 100 / 78;
  background: radial-gradient(ellipse at 80% 5%, var(--halo), transparent 72%), var(--surface);
  border-radius: 1.5cqw;
  box-shadow: 0 22px 56px -22px #16385e38, 0 0 0 1px var(--line);
  --app-bg: #f8f9fc;
  --app-panel: #ffffff;
  --app-text: #20232b;
  --app-line: #1b22371a;
  overflow: hidden;
  isolation: isolate;
  text-align: left;
  font-size: 2.35cqw;
  line-height: 1.4;
}
.dark .canvas {
  --app-bg: #161b26;
  --app-panel: #232a39;
  --app-text: #eff4ff;
  --app-line: #dcecff22;
}
.canvas header { display: flex; align-items: center; gap: 1.5cqw; font-size: 3.35cqw; font-weight: 700; }
.directory, .detail, .wall, .collection-heading {
  position: absolute;
  inset: 0;
  background: var(--app-bg);
  color: var(--app-text);
  opacity: 0;
  transition: opacity .38s;
}
[data-scene="files"] .directory, [data-scene="wall"] .wall,
[data-scene="detail"] .detail, [data-scene="collection"] .collection-heading { opacity: 1; }
.directory header {
  position: absolute;
  inset: 5cqw 5cqw auto;
}
.directory header svg { width: 4.5cqw; }
.file, .cover {
  --row: calc(15cqw + var(--i) * 14.8cqw);
  --match: calc(1s + var(--i) * .75s);
}
.file {
  position: absolute;
  top: var(--row);
  left: 5%;
  width: 90%;
  height: 12.6cqw;
  display: flex;
  align-items: center;
  background: var(--vp-c-bg);
  border-radius: 1.6cqw;
  padding-inline: 12% 4%;
  box-shadow: 0 .5cqw 1.6cqw #192f520a;
  font-variant-numeric: tabular-nums;
}
.file-icon { position: absolute; left: 4%; width: 5cqw; }
.file b { display: block; color: var(--ink); font-size: 2.5cqw; }
.file i {
  margin-left: auto;
  width: 3.6cqw;
  height: 3.6cqw;
  border-radius: 50%;
  background: #0b9971;
  border: .24cqw solid transparent;
}
.file i::after {
  content: '';
  display: block;
  width: 1.65cqw;
  height: .95cqw;
  box-sizing: content-box;
  border: solid white;
  border-width: 0 0 max(1px, .3cqw) max(1px, .3cqw);
  transform: translate(.55cqw,.7cqw) rotate(-45deg);
}
[data-scene="files"] .file { animation: file-in .5s var(--ease) calc(.08s * var(--i)) backwards; }
[data-scene="files"] .file span { animation: shift .35s var(--match) backwards; color: var(--muted); }
[data-scene="files"] .file i { animation: tick .32s var(--match) backwards; }
[data-scene="files"] .file b, [data-scene="files"] .file i::after { animation: appear .3s var(--match) backwards; }
.scanner {
  position: absolute;
  z-index: 3;
  left: 4%;
  top: 10cqw;
  width: 92%;
  height: 5cqw;
  opacity: 0;
  background: linear-gradient(transparent, #549cff36);
  border-bottom: .3cqw solid #78baff;
}
[data-scene="files"] .scanner { animation: scan 3s .65s linear; }
@keyframes scan {
  0% { transform: translateY(0); }
  8%, 93% { opacity: 1; }
  100% { transform: translateY(59cqw); }
}
@keyframes intro { from { opacity: 0; transform: translateY(12px); } }
@keyframes file-in { from { transform: translateX(calc((var(--i) - 1.5) * 2cqw)); } }
@keyframes tick { from { background: transparent; border-color: var(--line); } }
@keyframes shift { from { color: var(--ink); transform: translateY(1.7cqw); } }
@keyframes appear { from { opacity: 0; } }

/* 与客户端相同的 2:3 封面、取色标题区和角标。 */
.wall { padding: 3cqw 3.5cqw 0; }
.row-title, .actions, .metadata, .season-title, .progress {
  display: flex;
  align-items: center;
}
.row-title i, .season-title small { margin-left: auto; }
.actions span, .season-title span, .metadata span {
  background: var(--app-panel);
  border: 1px solid var(--app-line);
  padding: .55cqw 1cqw;
  border-radius: .56cqw;
}
.actions span:first-child { background: #5975f5; color: white; }
.row-title { font-size: 2.65cqw; margin: 0 0 1.25cqw; font-weight: 650; gap: .8cqw; }
.row-title span, .row-title i { color: var(--muted); font-style: normal; }
.resume { position: absolute; inset: 50.5cqw 3.5cqw auto; }
.resume .row-title { margin-bottom: .8cqw; }
.recent, .episodes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5cqw; }
.recent > div {
  position: relative;
  background: var(--tint);
  border-radius: .9cqw;
  color: white;
  overflow: hidden;
}
.recent img { width: 100%; height: 13cqw; object-fit: cover; object-position: 50% 36%; }
.recent span, .recent small { display: block; margin: .42cqw 1cqw; font-size: 1.6cqw; }
.recent small { font-size: 1.35cqw; opacity: .9; }
.recent > div::after {
  content: '';
  position: absolute;
  top: 12.55cqw;
  width: var(--progress);
  height: .45cqw;
  background: #f6b949;
}
.cover {
  position: absolute;
  top: 0;
  left: 0;
  width: 21.9cqw;
  transform-origin: left top;
  transform: translate(calc(3.5cqw + var(--i) * 23.7cqw), 8.15cqw);
  transition: transform .9s var(--ease), opacity .35s;
}
.cover img {
  width: 100%;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  border-radius: .95cqw;
  box-shadow: 0 .4cqw 1cqw #0c223617;
}
.legend {
  position: relative;
  margin-top: -1cqw;
  padding: 1.5cqw 1cqw .7cqw;
  border-radius: 0 0 .95cqw .95cqw;
  font-size: 1.43cqw;
  color: white;
  background: var(--tint);
}
.legend b { display: block; font-weight: 550; font-size: 1.76cqw; margin-bottom: .25cqw; }
.legend em, .still em { position: absolute; bottom: .55cqw; right: .9cqw; font-style: normal; font-size: 2.1cqw; }
.finished em, .series em { color: #ff827b; }
.score, .unseen, .still i, .still small {
  position: absolute;
  font-size: 1.46cqw;
  font-style: normal;
  background: #ffffffc9;
  color: #16191f;
  padding: .22cqw .64cqw;
  border-radius: .7cqw;
}
.score { top: .74cqw; left: .74cqw; }
.unseen, .still i {
  top: .74cqw;
  right: .74cqw;
  text-align: center;
  border-radius: 50%;
  width: 2.8cqw;
  line-height: 2.8cqw;
  padding: 0;
  background: #101821a8;
  color: white;
}
.legend, .cover .score, .unseen { transition: opacity .25s; }
[data-scene="files"] .cover {
  transform: translate(8cqw, calc(var(--row) + 1.35cqw)) scale(.30);
  transition: none;
  animation: appear .32s var(--match) backwards;
}
:is([data-scene="files"],[data-scene="detail"]) .cover :is(.legend,.score,.unseen) { opacity: 0; }
[data-scene="wall"] .cover { transition-delay: calc((3 - var(--i)) * .07s); }
[data-scene="wall"] .cover :is(.legend,.score,.unseen) { transition-delay: .65s; }
[data-scene="wall"] .wall { transition-delay: .34s; }
[data-scene="wall"] .resume { animation: intro .55s .9s var(--ease) backwards; }
[data-scene="wall"] .series { animation: select-series .68s 4.25s var(--ease) forwards; }
@keyframes select-series {
  to { translate: 0 -.55cqw; filter: drop-shadow(0 .8cqw .75cqw #15336555); }
}

/* 海报从首页最后一列移到详情左下方，背景渐隐到客户端主题色。 */
.detail { overflow: hidden; }
.backdrop {
  position: absolute;
  inset: 0 0 auto;
  height: 48cqw;
  background: linear-gradient(transparent 8%, var(--app-bg) 100%),
    url('../../assets/welcome/Ocean0.jpg') center 31% / cover;
}
[data-scene="detail"] .cover { opacity: 0; transform: translate(3.5cqw, 14cqw) scale(.8); }
[data-scene="detail"] .cover.series { opacity: 1; transform: translate(3.5cqw, 14cqw) scale(.93); z-index: 1; }
[data-scene="detail"] .series img { box-shadow: 0 .7cqw 1.8cqw #10244026; }
.info {
  position: absolute;
  inset: 14.2cqw 3cqw auto 27cqw;
  font-size: 1.9cqw;
}
.info strong { font-size: 4.2cqw; letter-spacing: -.03em; }
.metadata { gap: .8cqw; margin: .35cqw 0 1.2cqw; font-size: 1.7cqw; }
.metadata span { padding: .12cqw .55cqw; font-size: 1.35cqw; }
.info p { color: var(--app-text); font-size: 1.85cqw; line-height: 1.6; margin: .55cqw 0 1.65cqw; text-wrap: balance; }
.progress { gap: .7cqw; font-size: 1.35cqw; }
.progress i { width: 15cqw; height: .68cqw; background: linear-gradient(90deg,#5443ab 33%,var(--app-line) 33%); border-radius: 3px; }
.actions { gap: .8cqw; margin-top: .6cqw; }
.actions span {
  display: grid;
  place-items: center;
  min-width: 4.1cqw;
  height: 3.8cqw;
  font-size: 1.8cqw;
}
.actions span:first-child { padding-inline: 1.6cqw; font-size: 1.75cqw; }
.actions span:nth-child(3) { color: #df4234; }
.actions svg { width: 1.9cqw; height: 1.9cqw; fill: none; stroke: currentColor; stroke-width: 1.6; }
.season {
  position: absolute;
  inset: auto 3cqw 2.35cqw;
  border: 1px solid var(--app-line);
  background: var(--app-panel);
  border-radius: .9cqw;
}
.highlights { opacity:0; }
[data-scene="detail"] .episode-list { animation: leave-list .4s 2.35s both; }
[data-scene="detail"] .highlights { animation: lift-clips .48s 2.42s both; }
[data-scene="detail"] .highlights .still img { animation: preview-clip 2.2s 2.45s both; }
@keyframes leave-list { to { transform:translateY(-45%); opacity:0; } }
@keyframes lift-clips { from { transform:translateY(30%); } to { opacity:1; } }
@keyframes preview-clip { to { transform:scale(1.16); } }
.season-title {
  padding: .95cqw 1.35cqw;
  gap: 1.25cqw;
  border-bottom: 1px solid var(--app-line);
  font-size: 1.55cqw;
}
.season-title b { font-size: 1.95cqw; }
.season-title small { font-size: 1.4cqw; color: var(--muted); }
.episodes { gap: .9cqw; padding: 1cqw; }
.episode {
  text-align: center;
  padding: .55cqw;
  font-size: 1.85cqw;
  border-radius: .75cqw;
  border: 1px solid var(--app-line);
}
.episode:nth-child(2) { border-color: #6656c6; box-shadow: 0 0 0 .1cqw #6656c6; }
.still { position: relative; overflow: hidden; border-radius: .48cqw; margin-bottom: .6cqw; color: white; }
.still img { width: 100%; aspect-ratio: 16 / 8; object-fit: cover; }
.still small { left: .5cqw; bottom: .5cqw; }
.still i { background: #18243780; }
.episode-list .episode:first-child i { background: #107333; }
.episode-list .episode:first-child .still::after { content: ''; position: absolute; inset: auto 0 0; height: .45cqw; background: #eaae3a; }
.play-mark {
  position: absolute;
  inset: 50% auto auto 50%;
  transform: translate(-50%, -50%);
  background: #122137ac;
  border: 1px solid #ffffff8a;
  border-radius: 50%;
  width: 5cqw;
  line-height: 5cqw;
  font-size: 2.35cqw;
}
[data-scene="detail"] .info, [data-scene="detail"] .episode {
  animation: intro .55s var(--ease) calc(.42s + var(--i, 0) * .12s) backwards;
}
[data-scene="detail"] .play-mark { animation: appear .35s 1.15s backwards; }
.collection-heading { display: flex; align-items: flex-start; padding: 4cqw 3.2cqw; gap: 1cqw; }
.collection-heading header { margin-right: auto; }
.collection-heading span {
  padding: .7cqw 1.6cqw;
  font-size: 2.1cqw;
  color: var(--vp-c-brand-1);
  border-radius: 1cqw;
  background: var(--vp-c-bg);
}
[data-scene="collection"] .collection-heading span { animation: intro .45s var(--ease) backwards; }
[data-scene="collection"] .collection-heading span:last-child { animation-delay: .2s; }
[data-scene="collection"] .cover {
  transform: translate(calc(8cqw + var(--i) * 28.8cqw), 16.5cqw) scale(1.2);
  transition-delay: calc(.25s + var(--i) * .14s);
}
[data-scene="collection"] .series { opacity: 0; transform: translate(6cqw, 6cqw) scale(.75); transition-delay: 0s; }
.watched {
  position: absolute;
  inset: 0 0 auto;
  aspect-ratio: 2 / 3;
  display: grid;
  place-items: center;
  border-radius: 1.4cqw;
  background: #06182caa;
  color: white;
  font-weight: 600;
  animation: appear .4s 2.1s backwards;
}
/* 观看状态改变后，移出不再符合条件的影片，其余两张海报补位。 */
[data-scene="collection"] .finished { animation: remove-watched .55s 3.1s var(--ease) forwards; }
[data-scene="collection"] .cover:not(.series, .finished) { animation: regroup .7s 3.25s var(--ease) forwards; }
@keyframes remove-watched { to { opacity: 0; translate: 0 -4cqw; } }
@keyframes regroup { to { translate: calc((1 - var(--i)) * 14.4cqw) 0; } }
.zp-tour:not(.running) *, .zp-tour:not(.running) .file i::after { animation-play-state: paused !important; }
.zp-tour:not(.running) .caption { animation: none; }
.reduced *, .staticPreview .canvas *, :is(.reduced, .staticPreview) .file i::after { animation: none !important; transition: none !important; }
.reduced .watched, .staticPreview .watched { display: none; }
.reduced .autoplay { display: none; }
@container (max-width: 490px) {
  .canvas { aspect-ratio: 100 / 80; }
  .metadata, .info b, .actions span:first-child, .season-title { font-size: 2.15cqw; }
  .progress { display: none; }
  .row-title, .season-title b { font-size: 2.9cqw; }
  .cover { transform: translate(calc(3.5cqw + var(--i) * 23.7cqw), 9cqw); }
  .score, .unseen, .still small, .still i, .legend, .recent small { font-size: 1.93cqw; }
  .legend b, .recent span, .episode { font-size: 2.32cqw; }
  .resume { top: 53cqw; }
  .recent img { height: 12.3cqw; }
  .recent > div::after { top: 11.85cqw; }
  [data-scene="detail"] .cover.series { transform: translate(3cqw, 11cqw) scale(.95); }
  .info { inset: 10cqw 3cqw auto 26cqw; }
  .info p { font-size: 2.28cqw; }
  .info strong { font-size: 4.8cqw; }
  .metadata span, .season-title small { font-size: 2cqw; }
  .actions span { height: 5cqw; min-width: 6cqw; font-size: 2.45cqw; }
  .actions svg { width: 2.9cqw; height: 2.9cqw; }
  .season { bottom: 2.5cqw; }
  .episode { padding: .7cqw; }
  .episodes { padding: 1.4cqw; }
  .collection-heading { padding: 6cqw; }
  [data-scene="collection"] .cover { transform: translate(calc(8cqw + var(--i) * 28.8cqw), 18cqw) scale(1.2); }
}
@media (max-width: 960px) {
  .zp-tour { grid-template-columns: 50% 46%; }
  .caption p { min-height: 7.4em; }
}
@media (max-width: 760px) {
  .zp-tour { display: flex; flex-direction: column; padding-block: 60px; }
  .caption p { min-height: 5.25em; }
  .caption .zp-link { margin: 8px 0 26px; }
  .tour-copy { width: 100%; }
  .canvas { font-size: 2.8cqw; }
  .canvas header { font-size: 3.8cqw; }
  .file b { font-size: 3.1cqw; }
}
@media (max-width: 365px) {
  .modes button { font-size: 12px; }
  .autoplay { width: 22px; }
}
</style>

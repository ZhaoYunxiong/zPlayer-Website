<script setup lang="ts">
import { withBase } from 'vitepress'
import evening from '../../assets/welcome/Coast-full.webp'
import peak from '../../assets/welcome/Mountain.webp'
import sea from '../../assets/welcome/Ocean2.jpg'

const features = [
  { id:'cast', title:'投屏与共享', text:'把正在看的影片，送上客厅大屏。', path:'tools/casting-and-sharing' },
  { id:'energy', title:'观影高能曲线', text:'沿着弹幕的高峰，直达精彩时刻。', path:'player/danmaku' },
  { id:'tools', title:'媒体处理工具箱', text:'剪辑、转码，或给视频内嵌字幕。', path:'tools/media-toolbox' },
  { id:'vault', title:'储物箱', text:'把私人影片收好，在播放器里解密观看。', path:'tools/storage-box' },
  { id:'download', title:'下载中心', text:'不同来源的下载进度，一处查看。', path:'media/downloads' },
  { id:'agent', title:'AI 智能助手', text:'说出想找的影片，让 AI 帮你查片库。', path:'settings/ai-chat' },
  { id:'records', title:'Bangumi 与 Trakt', text:'把观看记录同步到常用的追剧平台。', path:'sync/bangumi-and-trakt' }
]
</script>

<template>
  <section class="more zp-width" id="features">
    <h2>还有这些好用的小细节。</h2>
    <div class="mosaic">
      <a v-for="f in features" :key="f.id" :class="f.id" :href="withBase('/docs/'+f.path)">
        <h3>{{ f.title }}</h3>
        <p>{{ f.text }}</p>
        <div class="art" aria-hidden="true">
          <template v-if="f.id==='cast'">
            <img :src="evening" alt="" loading="lazy"><img :src="evening" alt="" loading="lazy">
          </template>
          <template v-else-if="f.id==='energy'">
            <svg viewBox="0 0 440 110" preserveAspectRatio="none">
              <path fill="currentColor" d="M0 110V95L14 81 23 85 33 68 49 87 80 78 93 83 112 38 117 47 125 28 134 76 150 82 165 66 175 89 208 74 219 79 236 42 241 58 248 48 260 86 274 69 297 72 309 26 315 36 324 4 336 57 344 52 350 73 359 60 370 83 382 54 392 80 405 70 420 90 440 73V110Z"/>
            </svg>
            <span>名场面来了！</span><i></i>
          </template>
          <template v-else-if="f.id==='tools'">
            <div class="strip"><img v-for="n in 4" :key="n" :src="sea" alt="" loading="lazy"></div>
            <i></i>
          </template>
          <svg v-else-if="f.id==='vault'" width="116" height="116" viewBox="0 0 104 104" fill="none">
            <path d="M32 48V31a20 20 0 0 1 40 0v17" stroke="currentColor" stroke-width="8"/>
            <rect x="15" y="39" width="74" height="57" rx="14" fill="currentColor"/>
            <path d="M48 56v23l17-11.5z" fill="white"/>
          </svg>
          <template v-else-if="f.id==='download'">
            <div v-for="(name,i) in ['山巅之上','日落海岸']" :key="name">
              <img :src="i ? evening : peak" alt="" loading="lazy">
              <span>{{ name }}<i :style="{ '--progress': i ? '45%' : '82%' }"></i></span>
            </div>
          </template>
          <template v-else-if="f.id==='agent'">
            <span>找一部关于海洋的纪录片。</span>
            <span>✦　《深蓝之境》在你的媒体库里。</span>
          </template>
          <template v-else>
            <span>Bangumi</span>
            <svg viewBox="0 0 60 40" width="48" stroke="currentColor" fill="none" stroke-width="2"><path d="M5 13H51L43 5M55 27H9L17 35"/></svg>
            <img :src="withBase('/assets/logo.png')" alt="" loading="lazy">
            <svg viewBox="0 0 60 40" width="48" stroke="currentColor" fill="none" stroke-width="2"><path d="M5 13H51L43 5M55 27H9L17 35"/></svg>
            <span>Trakt</span>
          </template>
        </div>
      </a>
    </div>
  </section>
</template>

<style scoped>
.more { padding-top:clamp(50px,6vw,100px); }
.more h2 { text-align:center; margin-bottom:42px; }
.mosaic { display:grid; grid-template-columns:repeat(6,minmax(0,1fr)); gap:18px; }
.mosaic a { grid-column:span 3; border-radius:20px; background:var(--surface); position:relative; overflow:hidden;
  padding:clamp(20px,2.3vw,34px); display:flex; flex-direction:column; color:var(--ink); }
.mosaic a:nth-child(n+3):nth-child(-n+5) { grid-column:span 2; }
.mosaic a:hover { transform:translateY(-4px); }
.mosaic h3 { font-size:clamp(19px,1.7vw,24px); font-weight:650; line-height:1.35; padding-right:28px; }
.mosaic h3::after { content:'↗'; position:absolute; right:1.4em; opacity:.68; font-weight:400; font-size:18px; }
.mosaic p { font-size:15px; margin:7px 0 20px; line-height:1.6; }
.art { position:relative; display:flex; align-items:center; justify-content:center; height:146px; margin-top:auto; }
.art>* { transition:transform .6s cubic-bezier(.2,.8,.2,1); }
.art img { object-fit:cover; }
.mosaic .cast { background:linear-gradient(130deg,#29233b,#42314d 58%,#b57865); color:white; }
.cast p,.energy p { color:#ffffffdb; }
.cast img { width:min(75%,274px); height:100%; border:5px solid #171722; border-radius:10px; box-shadow:0 12px 30px #13051d55; }
.cast img+img { position:absolute; right:18%; bottom:-5%; height:70%; width:54px; border-width:3px; }
.cast:hover img+img { transform:translateX(12px); }
.mosaic .energy { background:linear-gradient(120deg,#101a30,#203668); color:white; }
.energy svg { width:100%; height:78%; color:#8db3fd; }
.energy i { position:absolute; left:74%; top:5%; bottom:7%; width:2px; background:white; }
.energy i::after { content:''; position:absolute; left:-5px; top:-4px; width:12px; height:12px; background:white; border-radius:50%; }
.energy span { position:absolute; top:7%; left:27%; font-weight:600; }
.energy:hover span { transform:translateX(-45%); }
.strip { display:flex; height:68px; width:115%; position:absolute; gap:2px; }
.strip img { width:25%; }
.tools i { border:5px solid #ffd469; border-inline-width:10px; border-radius:8px; position:absolute; width:60%; height:76px; }
.tools:hover i { transform:translateX(15%); }
.mosaic .vault { background:linear-gradient(155deg,var(--surface),var(--halo)); }
.vault svg { color:#547de0; filter:drop-shadow(0 14px 15px #1d44993d); }
.vault:hover svg { transform:rotate(-6deg) scale(1.06); }
.download .art,.agent .art { flex-direction:column; gap:10px; }
.download .art div { padding:8px; width:100%; display:flex; background:var(--vp-c-bg); align-items:center; gap:12px; border-radius:8px; }
.download img { width:28%; height:46px; border-radius:5px; }
.download span { flex:1; font-size:13px; }
.download i { display:block; margin-top:8px; width:var(--progress); height:4px; background:#6291ff; border-radius:3px; transition:width .8s; }
.download:hover i { width:100%; }
.agent span { background:var(--vp-c-bg); padding:10px 14px; border-radius:14px 14px 14px 2px; align-self:flex-start; font-size:clamp(13px,1.3vw,16px); }
.agent span:first-child { align-self:flex-end; border-radius:14px 14px 2px 14px; background:#3264cd; color:white; }
.agent:hover span:last-child { transform:translateX(7px); }
.records .art { gap:3%; font-weight:650; font-size:clamp(13px,1.7vw,21px); }
.records img { width:14%; }
.records svg { width:10%; color:var(--muted); }
.records:hover img { transform:scale(1.15); }
@media(max-width:960px) {
  .mosaic { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .mosaic a,.mosaic a:nth-child(n+3):nth-child(-n+5) { grid-column:auto; }
  .mosaic .records { grid-column:1/-1; }
  .records img { max-width:72px; }
}
@media(max-width:650px) {
  .mosaic { grid-template-columns:1fr; gap:12px; }
  .art { height:110px; }
  .mosaic p { font-size:14px; }
  .more h2 { font-size:clamp(22px,6vw,34px); margin-bottom:24px; }
  .download img { height:36px; }
}
@media(prefers-reduced-motion:reduce) {
  .mosaic a:hover,.mosaic a:hover .art>* { transform:none; }
}
</style>

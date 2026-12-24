<script setup lang="ts">
import { ref } from 'vue'
import summer from '../../assets/welcome/summer-meeting.webp'
import road from '../../assets/welcome/summer-walk.webp'
import dream from '../../assets/welcome/Inception.jpg'
import coast from '../../assets/welcome/Coast-full.webp'
import mountain from '../../assets/welcome/Mountain-full.webp'
import sea from '../../assets/welcome/Ocean0.jpg'

const groups = [
  { name:'深夜放映厅', hint:'午夜到清晨五点，单次观看至少 10 分钟的作品。',
    works:[['夏夜来信',summer,'08.16  01:16'],['归途',road,'07.17  00:42'],['盗梦空间',dream,'01.11  00:53']] },
  { name:'周末专场', hint:'至少两个周末观影日，超过一半的观看时间在周末。',
    works:[['日落海岸',coast,'12.20  20:00'],['山巅之上',mountain,'01.03  20:00']] },
  { name:'久别重逢', hint:'隔了一段时间，又重新追了起来。',
    works:[['深蓝之境',sea,'04.21  20:00']] }
]
const selected = ref(0)
</script>

<template>
  <div class="insights" aria-label="年度观影画像和片单示例">
    <div class="portrait" :style="{ backgroundImage: 'linear-gradient(90deg,#081528f5,#08152899 55%,#08152811),url('+summer+')' }">
      <span>这一年的你</span>
      <strong>深夜放映员</strong>
      深夜放映占本期观看时长的 30%。<br>
      3 部作品，3 个深夜。<br>
      最晚那次，《夏夜来信》陪你到凌晨 02:31。
    </div>
    <div class="facts">
      <div><b>本期类型偏好</b>有类型记录的 8 部作品中，50% 属于剧情。</div>
      <div><b>与过去的自己相遇</b>观看时长　8.5 → 12.5 小时</div>
    </div>
    <div class="shelves" role="group" aria-label="查看分组片单">
      <button type="button" v-for="(group,i) in groups" :key="group.name" :aria-pressed="i===selected" @click="selected=i">{{ group.name }} <small>{{ group.works.length }}</small></button>
    </div>
    <div class="hint">{{ groups[selected].hint }}</div>
    <div class="works" :key="selected">
      <div v-for="[title,image,date] in groups[selected].works" :key="title">
        <img :src="image" alt="" loading="lazy">
        <b>{{ title }}</b><small>{{ date }}</small>
      </div>
    </div>
  </div>
</template>

<style scoped>
.insights { position:absolute; inset:0; border-radius:14px; overflow:hidden; background:#111f31; color:#fff;
  container-type:inline-size; box-shadow:0 0 0 1px #ffffff26; line-height:1.55; }
.portrait { background-position:center 42%; background-size:cover; font-size:1.83cqw; padding:2.6cqw 3.5cqw; }
.portrait strong { display:block; font-size:3.55cqw; margin:.2em 0; }
.facts { display:grid; grid-template-columns:1.3fr 1fr; margin:2.5cqw 3.5cqw; font-size:1.67cqw; color:#c7d6e7; }
.facts div { padding-left:1.3cqw; border-left:2px solid #9886ff; }
.facts b { font-size:2.2cqw; color:white; display:block; }
.shelves { display:flex; margin:0 3.5cqw; gap:3cqw; }
.shelves button { font-size:2.2cqw; padding:.3em 0; color:#a7bad0; }
.shelves button[aria-pressed=true] { font-weight:600; color:white; border-bottom:2px solid #99ceff; }
.hint { font-size:1.72cqw; margin:.7cqw 3.5cqw 1.4cqw; color:#bfd0de; }
.works { display:flex; gap:1.6cqw; padding-inline:3.5cqw; }
.works div { border-radius:1cqw; overflow:hidden; background:#344659; width:16.4cqw; padding-bottom:.6cqw; }
.works img { width:100%; aspect-ratio:2/3; object-fit:cover; }
.works b,.works small { display:block; font-size:1.58cqw; margin:.35em 1cqw 0; }
.works small { font-size:1.32cqw; }
@media(prefers-reduced-motion:no-preference) {
  .works { animation:reveal .36s; }
  @keyframes reveal { from { opacity:0; transform:translateY(8px); } }
}
@media(max-width:500px) {
  .portrait,.hint,.facts,.works b { font-size:2.1cqw; }
  .shelves button,.facts b { font-size:2.7cqw; }
  .works small { font-size:1.9cqw; }
  .works div { width:17cqw; }
}
</style>

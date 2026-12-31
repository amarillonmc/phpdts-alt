<script setup lang="ts">
import {computed} from 'vue'
import {t} from './ui.ts'
import type {CardBoard} from '../../packages/protocol/replay.ts'
const props=defineProps<{board:CardBoard,actor:string}>()
const names={practice:'tablePractice',hard:'tableHard',live:'tableLive',mirror:'tableMirror',draft:'tableDraft'}
const results={win:'tableWin',loss:'tableLoss',draw:'tableDraw'}
const sides=computed(()=>[{name:props.actor,side:props.board.self},{name:props.board.opponent,side:props.board.opponentSide}])
const colors=['W','R','Y','G','B']
const path=(id:number)=>'/img/fcg/cards/'+String(id).padStart(3,'0')+'.png'
</script>

<template>
  <div class="table-view">
    <div class="duel-summary">
      <small>{{ t(names[board.kind]) }}</small>
      <h2>{{ t('tableTurn',{n:board.turn}) }}</h2>
      <b v-if="board.result" :class="board.result">{{ t(results[board.result]) }}</b>
    </div>
    <div class="seat-pair">
      <section v-for="({name,side},i) in sides" :key="i" class="seat">
        <h3>{{ name }} <small v-if="side.done">{{ t('tableDone') }}</small></h3>
        <dl>
          <div v-for="k of (['hp','attack','defense','hand','deck'] as const)" :key="k">
            <dt>{{ t(({hp:'hp',attack:'att',defense:'def',hand:'tableHand',deck:'tableDeck'})[k]) }}</dt>
            <dd>{{ side[k] }}</dd>
          </div>
        </dl>
        <div class="energy" :aria-label="t('tableEnergy')" :title="t('tableEnergy')">
          <span v-for="(n,k) in side.energy" :key="k" :class="'pip '+colors[k]" :title="t('tableColor'+colors[k])">
            <b>{{ colors[k] }}</b>{{ n }}<small>{{ side.growth[k]>=0?'+':'' }}{{ side.growth[k] }}</small>
          </span>
        </div>
        <p v-if="side.monster">
          <small>{{ t('tableAlly') }}</small> {{ side.monster.name }}
          <span>{{ t('hp') }} {{ side.monster.hp }} · {{ t('att') }} {{ side.monster.attack }} · {{ t('def') }} {{ side.monster.defense }}</span>
        </p>
        <p v-if="side.field">
          <small>{{ t('tableField') }}</small> {{ side.field==='hidden'?t('tableHidden'):side.field.name }}
        </p>
      </section>
    </div>
    <h3 class="hand-caption">{{ t('tableFace',{name:actor}) }}</h3>
    <div v-if="board.hand.length" class="hand">
      <div v-for="(card,i) in board.hand" :key="i" :class="['card',card.color]">
        <img :src="path(card.id)" alt="" width="50" height="58" decoding="async">
        <div>
          <small>{{ t('tableColor'+card.color) }} · {{ t('tableCost') }} {{ card.cost }}</small>
          <span>{{ card.name }}</span>
        </div>
      </div>
    </div>
    <small v-else>{{ t('tableEmpty') }}</small>
  </div>
</template>

<style scoped>
.table-view{--card-bg:#0d1822;min-width:0;overflow-wrap:anywhere;container-type:inline-size}
.duel-summary{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-bottom:14px}
.duel-summary small{color:#cedce1;letter-spacing:.04em}
.duel-summary b{margin-left:auto;color:var(--glow);font-size:1.15rem}
.duel-summary .loss{color:#ffada6}
.duel-summary .draw{color:var(--ink)}
.seat-pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.seat{border-radius:8px;box-shadow:inset 3px 0 var(--glow);background:var(--card-bg);padding:14px 16px}
.seat:last-child{box-shadow:inset 3px 0 #f99e81}
.seat h3{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}
.seat small{font-weight:400;color:#b1c3ce}
.seat dl{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 8px;margin:9px 0}
.seat dt{color:#b4cad4;font-size:.81rem}
.seat dd{font-size:1.1rem;font-weight:600}
.seat p{font-size:.92rem;margin-top:8px}
.seat p span{display:block;color:#cad5e1}
.energy{display:flex;gap:4px 9px;justify-content:space-between;flex-wrap:wrap}
.pip{display:inline-flex;align-items:baseline;gap:3px;font-size:.9rem}
.pip b{color:var(--hue);font-size:.8rem}
.pip small{font-size:.72rem}
.W{--hue:#f8f2eb}.R{--hue:#ff968a}.Y{--hue:#ffd367}.G{--hue:#84edac}.B{--hue:#84c7ff}
.hand-caption{font-size:.94rem;margin:18px 0 8px}
.hand{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(158px,100%),1fr));gap:8px}
.card{background:var(--card-bg);border-radius:5px;display:flex;align-items:center;font-size:.88rem;line-height:1.3;gap:8px;padding:6px;border-bottom:2px solid var(--hue)}
.card img{object-fit:cover;border-radius:4px;flex:none}
.card small{display:block;color:var(--hue);font-size:.77rem;margin-bottom:3px}
@container(max-width:620px){
  .seat-pair{grid-template-columns:minmax(0,1fr)}
  .seat{padding:10px 12px}
  .seat dl{margin:5px 0;gap:5px}
  .energy{gap:4px}
  .hand{grid-template-columns:repeat(auto-fit,minmax(min(135px,100%),1fr))}
  .card img{width:39px;height:47px}
  .duel-summary{gap:6px}
}
</style>

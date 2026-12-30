<script setup lang="ts">
import TopBar from './TopBar.vue'
import {t} from './ui.ts'
import {pictograms,useStudio} from './studio-model.ts'
const {
  wearables,themes,current,slot,theme,themed,page,count,tiles,light,compare,currentId,partName,source,
  changed,undo,redo,historyStep,shuffle,pick,setNumber,number,partError,error,inputCode,importText,showImport,
  code,asLink,sharing,fallbackText,copyStatus,copy,manual,reset
}=useStudio()
</script>
<template>
  <TopBar active="studio"/>
  <main class="sf-workshop">
    <div class="sf-head">
      <section>
        <a href="/build.php" class="sf-overline">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>
          {{ t('backToCity') }}
        </a>
        <h1>{{ t('studio') }}</h1>
      </section>
      <button id="open-look" @click="showImport">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16v4h16v-4M7 10l5 5 5-5m-5 5V3"/></svg>
        {{ t('loadCode') }}
      </button>
    </div>
    <div class="sf-layout">
      <section class="sf-showcase">
        <div class="sf-stage" :data-light="light">
          <div class="sf-live"><b></b>{{ compare?t('original'):t('fireseed') }}</div>
          <button class="sf-light" :aria-label="t('mood')" :title="t('mood')" @click="light=(light+1)%3">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0"/></svg>
          </button>
          <img id="look" :src="source" :alt="t('lookTitle')" draggable="false"/>
          <button class="sf-compare" :disabled="!changed" :aria-pressed="compare" @pointerdown="($event.currentTarget as HTMLElement).setPointerCapture($event.pointerId);compare=true"
            @pointerup="compare=false" @pointercancel="compare=false" @lostpointercapture="compare=false" @blur="compare=false"
            @keydown.space.prevent="compare=true" @keyup.space.prevent="compare=false" @keydown.enter.prevent="compare=true" @keyup.enter.prevent="compare=false">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M8 5H3v14h5m8-14h5v14h-5"/></svg>{{ t('compare') }}
          </button>
        </div>
        <div class="sf-tools">
          <div class="sf-history">
            <button id="shuffle" class="sf-shuffle" @click="shuffle">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h3c6 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3"/></svg>{{ t('newLook') }}
            </button>
            <button id="undo" :aria-label="t('undo')" :title="t('undo')" :disabled="!undo.length" @click="historyStep(true)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 3 10l6 6M3 10h10q7 0 7 9"/></svg>
            </button>
            <button id="redo" :aria-label="t('redo')" :title="t('redo')" :disabled="!redo.length" @click="historyStep(false)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 4 6 6-6 6m6-6H11q-7 0-7 9"/></svg>
            </button>
          </div>
          <button id="reset-look" :disabled="!changed" @click="reset">{{ t('reset') }}</button>
          <p>{{ t('previewNote') }}</p>
        </div>
      </section>
      <section class="sf-wardrobe">
        <div class="sf-categories" :aria-label="t('slots')" role="group">
          <button v-for="s of wearables" :key="s" :data-slot="s" :aria-pressed="slot===s" @click="slot=s">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="pictograms[s]"/></svg>
            <span>{{ t(s) }}</span>
            <i v-if="current[s]!=null" :title="t('equipped')"></i>
          </button>
        </div>
        <div class="sf-wardrobe-head">
          <h2>{{ t(slot) }} <small>{{ partName }}</small></h2>
          <button class="sf-clear" :disabled="currentId==null" @click="pick()">{{ t('clear') }}</button>
          <div class="sf-palette" role="group" :aria-label="t('filter')">
            <button v-for="color of (['all',...themes] as const)" :key="color" :aria-label="t(color)" :title="t(color)" :data-color="color"
              :aria-pressed="theme===color" @click="theme=color"><span v-if="color==='all'">{{ t('all') }}</span><b v-else></b></button>
          </div>
        </div>
        <p v-if="theme!=='all'&&!themed" role="status" class="sf-note">{{ t('allPalette') }}</p>
        <div class="sf-tiles">
          <button v-for="tile of tiles" :key="slot+'-'+tile.id" :data-part="tile.id"
            :aria-label="t('part',{part:t(slot),id:tile.id})" :title="String(tile.id)" :aria-pressed="currentId===tile.id"
            @click="pick(tile.id)">
            <img :src="tile.url" alt="" draggable="false"/>
            <span v-if="currentId===tile.id">✓</span>
          </button>
        </div>
        <div class="sf-bottom">
          <form class="sf-id" @submit.prevent="setNumber">
            <input id="part-id" v-model="number" maxlength="10" inputmode="numeric" autocomplete="off" :aria-label="t('number')" :placeholder="t('number')"/>
            <button :disabled="!number">{{ t('load') }}</button>
          </form>
          <div class="sf-pages">
            <button :disabled="page===0" :aria-label="t('prev')" @click="page--">‹</button>
            <span>{{ t('page',{page:page+1,total:count}) }}</span>
            <button :disabled="page+1===count" :aria-label="t('next')" @click="page++">›</button>
          </div>
        </div>
        <p class="sf-note" :class="{'sf-invalid':partError}" role="status">{{ partError||t('partHint') }}</p>
      </section>
      <section class="sf-output">
        <div>
          <h2>{{ t('share') }}</h2>
          <code id="share-code">{{ code }}</code>
        </div>
        <div class="sf-actions">
          <button id="copy-code" @click="copy(code)">{{ t('copyCode') }}</button>
          <button id="copy-link" @click="copy(asLink)">{{ t('copyLink') }}</button>
          <a class="button" id="download-look" :download="code+'.svg'" :href="source">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17v4h18v-4M7 10l5 5 5-5m-5 5V2"/></svg>{{ t('export') }}
          </a>
        </div>
      </section>
    </div>
    <p class="sf-toast" v-if="copyStatus" role="status">{{ copyStatus }}</p>
    <dialog ref="sharing" class="sf-import" aria-labelledby="share-dialog-title">
      <form @submit.prevent="manual?sharing?.close():importText(inputCode)">
        <h2 id="share-dialog-title">{{ manual?t('copyFallback'):t('loadCode') }}</h2>
        <label v-if="manual">{{ t('clipboard') }}
          <input ref="fallbackText" readonly :value="manual" @focus="fallbackText?.select()"/>
        </label>
        <label v-else>{{ t('newCode') }}<input v-model="inputCode" maxlength="512" id="load-input" autofocus autocomplete="off" spellcheck="false" placeholder="SF1-…"/></label>
        <p class="sf-invalid" role="alert" v-if="error">{{ error }}</p>
        <div class="sf-actions">
          <button type="button" @click="sharing?.close()">{{ manual?t('close'):t('cancel') }}</button>
          <button v-if="!manual" type="submit" class="sf-shuffle" :disabled="!inputCode.trim()">{{ t('load') }}</button>
        </div>
      </form>
    </dialog>
  </main>
</template>

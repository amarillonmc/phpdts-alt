<script setup lang="ts">
import {locale,t,prefer} from './ui.ts'
const props=defineProps<{active:string}>()
</script>

<template>
  <header class="rail">
    <a class="brand" href="/" :title="t('lobby')">
      <svg viewBox="0 0 42 38" aria-hidden="true">
        <path d="M3 0H14L21 8 28 0H39L27 14 32 19 41 11V23L22 38 1 23V11L10 19 15 14Z"/>
        <path class="cut" d="M21 19 27 24 21 29 15 24Z"/>
      </svg>
      <span>BUFFALO</span>
    </a>
    <nav>
      <a v-for="item of [{id:'lobby',url:'/'},{id:'game',url:'/game.php'},{id:'replay',url:'/record.php'}]" :key="item.id"
        :href="item.url" :aria-current="props.active===item.id?'page':undefined">{{ t(item.id) }}</a>
    </nav>
    <label class="locale">
      <svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9"/><ellipse cx="10" cy="10" rx="4" ry="9"/><path d="M1 10h18"/></svg>
      <select :value="locale" :aria-label="t('language')" @change="prefer({language:($event.target as HTMLSelectElement).value})">
        <option value="zh-Hans">简体中文</option>
        <option value="zh-Hant">繁體中文</option>
        <option value="en">English</option>
      </select>
    </label>
  </header>
</template>

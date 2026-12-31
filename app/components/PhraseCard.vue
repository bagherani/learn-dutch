<script setup lang="ts">
import type { Phrase } from '~/course'

defineProps<{ phrase: Phrase }>()
</script>

<template>
  <article class="phrase panel">
    <div class="phrase-head">
      <strong dir="ltr" lang="nl">{{ phrase.nl }}</strong>
      <div class="actions">
        <Listen :phrase="phrase" />
        <Listen :phrase="phrase" slow />
        <SavePhrase :id="phrase.id" />
      </div>
    </div>
    <div lang="fa" dir="rtl">{{ phrase.fa }}</div>
    <div lang="en" dir="ltr">{{ phrase.en }}</div>
  </article>
</template>

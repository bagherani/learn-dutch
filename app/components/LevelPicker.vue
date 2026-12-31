<script setup lang="ts">
import { levels } from '~/course'

const { progress, level, label, t } = useCourse()
</script>

<template>
  <div class="levels" role="group" :aria-label="t('Choose a level', 'انتخاب سطح')">
    <button v-for="option in levels" :key="option.id" :aria-pressed="option.id === level.id" @click="progress.level = option.id">
      <strong>{{ option.id }}</strong> <span>{{ label(option) }}</span>
    </button>
  </div>
</template>

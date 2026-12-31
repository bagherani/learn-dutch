<script setup lang="ts">
import { Bookmark } from '@lucide/vue'

const props = defineProps<{ id: string }>()
const { progress, t } = useCourse()
const selected = computed(() => progress.value.saved.includes(props.id))
function toggle() {
  const { saved } = progress.value
  if (selected.value) saved.splice(saved.indexOf(props.id), 1)
  else saved.push(props.id)
}
</script>

<template>
  <button class="icon save" :aria-pressed="selected"
    :aria-label="selected ? t('Remove bookmark', 'حذف از ذخیره‌ها') : t('Save to phrasebook', 'ذخیره در عبارت‌ها')" @click="toggle">
    <Bookmark :fill="selected ? 'currentColor' : 'none'" />
  </button>
</template>

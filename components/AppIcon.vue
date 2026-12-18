<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       :stroke-width="stroke" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"
       :class="{'flip-rtl': flipInRtl}" v-html="paths[name]"/>
</template>

<script setup lang="ts">
const props = withDefaults(defineProps<{
  name: 'plus' | 'trash' | 'chevron-down' | 'chevron-up' | 'share' | 'copy' | 'text' | 'close' | 'check' | 'search' | 'arrow-back' | 'retry' | 'user' | 'send' | 'info'
  size?: number
  stroke?: number
}>(), {size: 18, stroke: 2})

const flipInRtl = computed(() => props.name === 'arrow-back')

const paths: Record<string, string> = {
  'plus': '<path d="M12 5v14M5 12h14"/>',
  'trash': '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  'chevron-up': '<path d="m6 15 6-6 6 6"/>',
  'share': '<path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',
  'copy': '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h8"/>',
  'text': '<path d="M5 6h14M5 10h14M5 14h9M5 18h6"/>',
  'close': '<path d="M6 6l12 12M18 6 6 18"/>',
  'check': '<path d="m5 12 5 5 9-10"/>',
  'search': '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  'arrow-back': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  'retry': '<path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5"/>',
  'user': '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  'send': '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4 18-7z"/>',
  'info': '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
}
</script>

<style scoped>
svg {
  display: block;
  flex: none;
}
</style>

<template>
  <div class="scale" :class="[`size-${size}`, `tone-${tone}`]" role="img" :aria-label="label">
    <div class="track">
      <div class="fill">
        <span
            v-for="seg in drawn"
            :key="seg.index"
            class="seg"
            :style="{width: `${seg.pct}%`, background: `var(--${nutrient})`, opacity: seg.opacity}"
            :title="`${seg.label}: ${fmt(seg.value)}`"
        />
      </div>
      <span v-if="over" class="over" :style="{insetInlineStart: `${refPct}%`, width: `${over}%`}"/>
    </div>
    <span v-if="range" class="bracket" :style="{insetInlineStart: `${rangeStartPct}%`, width: `${refPct - rangeStartPct}%`}"/>
    <span v-else-if="target" class="tick" :style="{insetInlineStart: `${refPct}%`}"/>
  </div>
</template>

<script setup lang="ts">
import type {IMealShare} from "~/composables/nutrients/useNutrients";
import type {NutrientKey} from "~/consts/nutrients";

const props = withDefaults(defineProps<{
  nutrient: NutrientKey
  segments: IMealShare[]
  target?: number | null
  range?: [number, number] | null
  size?: 'sm' | 'md' | 'lg'
  tone?: 'dark' | 'light'
  label?: string
}>(), {size: 'md', tone: 'dark', target: null, range: null, label: ''})

const {fmt} = useFormat()

// Meal shades step down in strength so neighbouring meals stay apart.
const SHADES = [1, 0.74, 0.56, 0.42, 0.32, 0.25]

const total = computed(() => props.segments.reduce((sum, s) => sum + s.value, 0))

// The reference (target, or the top of the range) always sits at 80% of the
// track when there is room, so every scale with a target reads the same way.
const reference = computed(() => props.range ? props.range[1] : (props.target ?? 0))

const max = computed(() => {
  if (reference.value > 0) return Math.max(reference.value / 0.8, total.value)
  return total.value
})

const pct = (v: number) => max.value > 0 ? (v / max.value) * 100 : 0

const drawn = computed(() => {
  let shade = 0
  return props.segments
      .filter(s => s.value > 0)
      .map(s => ({...s, pct: pct(s.value), opacity: SHADES[shade++ % SHADES.length]}))
})

const refPct = computed(() => pct(reference.value))
const rangeStartPct = computed(() => props.range ? pct(props.range[0]) : 0)
const over = computed(() => reference.value > 0 && total.value > reference.value ? pct(total.value) - refPct.value : 0)
</script>

<style scoped lang="scss">
.scale {
  position: relative;
  width: 100%;
  padding-block: 4px;
}

.track {
  position: relative;
  height: var(--h);
  border-radius: 3px;
  overflow: hidden;
}

.fill {
  display: flex;
  gap: 2px;
  height: 100%;
}

.seg {
  display: block;
  height: 100%;
  min-width: 2px;
  transition: width 260ms var(--ease-out);
}

.over {
  position: absolute;
  top: 0;
  bottom: 0;
  background: repeating-linear-gradient(-45deg, rgba(0, 0, 0, 0.42) 0 2px, transparent 2px 5px);
  pointer-events: none;
}

.tick {
  position: absolute;
  top: 0;
  bottom: 0;
  width: 2px;
  margin-inline-start: -1px;
  border-radius: 1px;
  background: var(--tick);
}

.bracket {
  position: absolute;
  top: 0;
  bottom: 0;
  border: 2px solid var(--tick);
  border-radius: 3px;
  pointer-events: none;
}

.size-sm { --h: 4px; }
.size-md { --h: 8px; }
.size-lg { --h: 14px; }

.tone-dark {
  --tick: var(--on-walnut);

  .track { background: var(--walnut-3); }
  .over { background: repeating-linear-gradient(-45deg, rgba(43, 33, 28, 0.55) 0 2px, transparent 2px 5px); }
}

.tone-light {
  --tick: var(--ink);

  .track { background: var(--rule-soft); }
}
</style>

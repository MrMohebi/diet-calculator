<template>
  <section class="day" aria-labelledby="day-title">
    <div class="head">
      <h2 id="day-title">{{ $t('dayTotal') }}</h2>
      <span class="count">{{ $t('mealsCount', {n: fmt(meals.length)}) }}</span>
    </div>

    <div class="hero">
      <span class="kcal num">{{ hasAnyFood ? fmt(Math.max(totalNutrients.energy, 0)) : '—' }}</span>
      <span class="of">
        <template v-if="requiredCalories">{{ $t('ofTarget', {target: fmt(requiredCalories)}) }}</template>
        <template v-else>{{ $t('kcal') }}</template>
      </span>
    </div>

    <p class="status" :class="energyState">
      <template v-if="!requiredCalories">{{ $t('noTargetYet') }}</template>
      <template v-else-if="energyState === 'over'">{{ $t('kcalOver', {n: fmt(energyDiff)}) }}</template>
      <template v-else-if="energyState === 'on'">{{ $t('onTarget') }}</template>
      <template v-else>{{ $t('kcalLeft', {n: fmt(energyDiff)}) }}</template>
    </p>

    <SpiceScale
        nutrient="energy"
        size="lg"
        :segments="mealShares('energy')"
        :target="requiredCalories"
        :label="energyLabel"
    />

    <ul class="macros">
      <li v-for="macro in MACROS" :key="macro.key">
        <div class="macro-row">
          <span class="name"><span class="swatch" :style="{background: `var(--${macro.key})`}"/>{{ $t(macro.key) }}</span>
          <span class="val num">
            {{ fmt(totalNutrients[macro.key]) }}<small v-if="totalNutrients[macro.key] >= 0">&nbsp;{{ $t('gramShort') }}</small>
          </span>
        </div>
        <SpiceScale
            :nutrient="macro.key"
            size="md"
            :segments="mealShares(macro.key)"
            :range="macro.key === 'protein' ? requiredProtein : null"
            :label="`${$t(macro.key)}: ${fmt(totalNutrients[macro.key])} ${$t('gramShort')}`"
        />
        <p v-if="macro.key === 'protein' && requiredProtein" class="sub" :class="proteinState">
          {{ $t('proteinRange', {from: fmt(requiredProtein[0]), to: fmt(requiredProtein[1])}) }}
          <span v-if="proteinState === 'under'"> · {{ $t('gBelow', {n: fmt(requiredProtein[0] - Math.max(totalNutrients.protein, 0))}) }}</span>
          <span v-else-if="proteinState === 'over'"> · {{ $t('gAbove', {n: fmt(totalNutrients.protein - requiredProtein[1])}) }}</span>
          <span v-else> · {{ $t('inRange') }}</span>
        </p>
      </li>
    </ul>

    <div v-if="hasAnyFood" class="legend">
      <h3>{{ $t('byMeal') }}</h3>
      <ol>
        <li v-for="(meal, i) in meals" :key="i">
          <span class="swatch" :style="{background: 'var(--energy)', opacity: shadeFor(i)}"/>
          <span class="meal-name">{{ meal.mealName || $t('untitledMeal') }}</span>
          <span class="num">{{ fmt(Math.max(mealTotals[i].energy, 0)) }}</span>
          <span class="num pct">{{ sharePct(i) }}</span>
        </li>
      </ol>
    </div>

    <div class="actions">
      <button type="button" class="btn btn-accent" @click="shareOpen = true">
        <AppIcon name="share"/>{{ $t('sharePlan') }}
      </button>
      <NuxtLink to="/export-text" class="btn btn-on-dark">
        <AppIcon name="text"/>{{ $t('asText') }}
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
import {useNutrients} from "~/composables/nutrients/useNutrients";
import {useTdee} from "~/composables/tdee/useTdee";
import {usePlans} from "~/composables/plans/usePlans";
import {MACROS} from "~/consts/nutrients";

const {t} = useI18n()
const {fmt} = useFormat()
const {meals, totalNutrients, mealTotals, mealShares, hasAnyFood} = useNutrients()
const {requiredCalories, requiredProtein} = useTdee()
const {shareOpen} = usePlans()

// Within 3% of the target counts as on target.
const energyState = computed(() => {
  if (!requiredCalories.value) return 'none'
  const total = Math.max(totalNutrients.value.energy, 0)
  const ratio = total / requiredCalories.value
  if (ratio > 1.03) return 'over'
  if (ratio >= 0.97) return 'on'
  return 'under'
})

const energyDiff = computed(() => Math.abs((requiredCalories.value ?? 0) - Math.max(totalNutrients.value.energy, 0)))

const proteinState = computed(() => {
  if (!requiredProtein.value) return 'none'
  const p = Math.max(totalNutrients.value.protein, 0)
  if (p < requiredProtein.value[0]) return 'under'
  if (p > requiredProtein.value[1]) return 'over'
  return 'in'
})

const energyLabel = computed(() => requiredCalories.value
    ? `${t('energy')}: ${fmt(Math.max(totalNutrients.value.energy, 0))} ${t('ofTarget', {target: fmt(requiredCalories.value)})}`
    : `${t('energy')}: ${fmt(Math.max(totalNutrients.value.energy, 0))} ${t('kcal')}`)

// Must mirror SpiceScale's shade order (only meals with energy get a shade).
const SHADES = [1, 0.74, 0.56, 0.42, 0.32, 0.25]
const shadeFor = (index: number) => {
  let n = 0
  for (let i = 0; i < index; i++) if (mealTotals.value[i].energy > 0) n++
  return mealTotals.value[index].energy > 0 ? SHADES[n % SHADES.length] : 0.15
}

const sharePct = (index: number) => {
  const total = Math.max(totalNutrients.value.energy, 0)
  if (total <= 0) return ''
  return t('percent', {n: fmt(Math.round((Math.max(mealTotals.value[index].energy, 0) / total) * 100))})
}
</script>

<style scoped lang="scss">
.day {
  background: var(--walnut);
  color: var(--on-walnut);
  border-radius: var(--r-lg);
  padding: 20px 20px 18px;
}

.head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;

  h2 {
    font-size: var(--fs-md);
    font-weight: 700;
  }
}

.count {
  font-size: var(--fs-sm);
  color: var(--on-walnut-muted);
}

.hero {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 4px 10px;
  margin-top: 14px;
}

.kcal {
  font-size: var(--fs-hero);
  font-weight: 700;
  line-height: 1;
  letter-spacing: -0.03em;
}

.of {
  font-size: var(--fs-md);
  color: var(--on-walnut-muted);
}

.status {
  margin: 6px 0 8px;
  font-size: var(--fs-sm);
  font-weight: 600;
  color: var(--on-walnut-muted);

  &.under { color: #f2c46d; }
  &.on { color: #b9d98f; }
  &.over { color: #f19aa0; }
}

.macros {
  list-style: none;
  margin: 18px 0 0;
  padding: 0;
  display: grid;
  gap: 12px;
}

.macro-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  font-size: var(--fs-sm);
}

.name {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.val {
  font-weight: 700;
  font-size: var(--fs-md);

  small {
    font-size: var(--fs-xs);
    font-weight: 400;
    color: var(--on-walnut-muted);
  }
}

.sub {
  font-size: var(--fs-xs);
  color: var(--on-walnut-muted);

  &.under span { color: #f2c46d; }
  &.in span { color: #b9d98f; }
  &.over span { color: #f19aa0; }
}

.legend {
  margin-top: 20px;
  padding-top: 14px;
  border-top: 1px solid var(--walnut-3);

  h3 {
    font-size: var(--fs-xs);
    font-weight: 600;
    color: var(--on-walnut-muted);
    margin-bottom: 6px;
  }

  ol {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 4px;
  }

  li {
    display: grid;
    grid-template-columns: auto 1fr auto 3.2em;
    align-items: center;
    gap: 8px;
    font-size: var(--fs-sm);
  }

  .meal-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .pct {
    text-align: end;
    color: var(--on-walnut-muted);
  }
}

.actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 20px;

  .btn {
    text-decoration: none;
  }
}

.btn-on-dark {
  background: var(--walnut-2);
  color: var(--on-walnut);
  border-color: var(--walnut-3);

  &:hover {
    background: var(--walnut-3);
  }
}
</style>

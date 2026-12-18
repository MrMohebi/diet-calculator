<template>
  <main id="main" class="export">
    <div class="bar">
      <NuxtLink to="/" class="btn btn-ghost back">
        <AppIcon name="arrow-back" :size="16"/>{{ $t('backToPlanner') }}
      </NuxtLink>
      <button type="button" class="btn btn-primary" @click="copy">
        <AppIcon :name="copied ? 'check' : 'copy'" :size="16"/>{{ copied ? $t('copied') : $t('copyText') }}
      </button>
    </div>

    <h1>{{ $t('planAsText') }}</h1>
    <p class="lead">{{ $t('planAsTextLead') }}</p>

    <pre class="sheet">{{ text }}</pre>
  </main>
</template>

<script setup lang="ts">
import {useNutrients} from "~/composables/nutrients/useNutrients";
import {useTdee} from "~/composables/tdee/useTdee";
import {useFoods} from "~/composables/foods/useFoods";
import {useToast} from "~/composables/useToast";
import {NUTRIENTS} from "~/consts/nutrients";

const {t} = useI18n()
const {fmt} = useFormat()
const {getFoods, foodName} = useFoods()
const {meals, totalNutrients, mealTotals, portionLabel} = useNutrients()
const {requiredCalories, requiredProtein} = useTdee()
const {show} = useToast()

const copied = ref(false)

const unitOf = (unit: 'kcal' | 'g') => unit === 'kcal' ? t('kcal') : t('gramShort')

const text = computed(() => {
  const lines: string[] = []

  if (requiredCalories.value) {
    lines.push(`${t('dailyRequiredCalories')}: ${fmt(requiredCalories.value)} ${t('kcal')}`)
  }
  if (requiredProtein.value) {
    lines.push(`${t('dailyRequiredProteins')}: ${t('range', {from: fmt(requiredProtein.value[0]), to: fmt(requiredProtein.value[1])})} ${t('gramShort')}`)
  }
  if (lines.length) lines.push('')

  meals.value.forEach((meal, i) => {
    const foods = meal.foods.filter(f => f.fdc_id !== 0)
    lines.push(`${meal.mealName || t('untitledMeal')} (${fmt(Math.max(mealTotals.value[i].energy, 0))} ${t('kcal')})`)
    if (!foods.length) {
      lines.push(`  ${t('emptyMeal')}`)
    }
    for (const food of foods) {
      if (food.fdc_id === -1) {
        lines.push(`  • ${food.customName || t('customFood')}`)
      } else {
        const portion = food.portions.find(p => p.id == food.selectedPortionId)
        lines.push(`  • ${foodName(food.fdc_id)}: ${fmt(food.amount)} ${portionLabel(portion)}`)
      }
    }
    lines.push('')
  })

  lines.push(`${t('total')}:`)
  for (const n of NUTRIENTS) {
    if (totalNutrients.value[n.key] >= 0) {
      lines.push(`  ${t(n.key)}: ${fmt(totalNutrients.value[n.key])} ${unitOf(n.unit)}`)
    }
  }

  return lines.join('\n')
})

const copy = async () => {
  try {
    await navigator.clipboard.writeText(text.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    show({tone: 'error', message: t('copyFailed')})
  }
}

onMounted(() => {
  getFoods()
})
</script>

<style scoped lang="scss">
.export {
  max-width: 720px;
  margin: 0 auto;
  padding: 20px 20px 48px;
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
}

.back {
  margin-inline-start: -10px;
  text-decoration: none;
}

h1 {
  font-size: var(--fs-2xl);
  font-weight: 700;
  letter-spacing: -0.01em;
}

.lead {
  margin-top: 4px;
  color: var(--muted);
  font-size: var(--fs-sm);
}

.sheet {
  margin: 16px 0 0;
  padding: 20px 22px;
  background: var(--panel);
  border: 1px solid var(--rule);
  border-radius: var(--r-lg);
  font-family: var(--font);
  font-size: var(--fs-md);
  line-height: 1.75;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  user-select: text;
  font-variant-numeric: tabular-nums;
}
</style>

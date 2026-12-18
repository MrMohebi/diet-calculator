<template>
  <section class="meal" :aria-label="meal.mealName || $t('untitledMeal')">
    <header class="meal-head">
      <label class="name">
        <span class="sr-only">{{ $t('mealName') }}</span>
        <input v-model="meal.mealName" class="name-input" :placeholder="$t('untitledMeal')" maxlength="40"/>
      </label>
      <span class="meal-kcal num">
        <strong>{{ fmt(Math.max(totals.energy, 0)) }}</strong> {{ $t('kcal') }}
        <span v-if="share" class="share">· {{ share }}</span>
      </span>
      <button type="button" class="icon-btn danger" :disabled="!canRemove" :aria-label="$t('removeMeal')"
              :title="canRemove ? $t('removeMeal') : $t('lastMealHint')" @click="$emit('remove')">
        <AppIcon name="trash" :size="17"/>
      </button>
    </header>

    <div v-if="meal.foods.length" class="cols" aria-hidden="true">
      <span class="col-food">{{ $t('food') }}</span>
      <span class="col-amount">{{ $t('amount') }}</span>
      <span class="col-unit">{{ $t('unit') }}</span>
      <span v-for="n in NUTRIENTS" :key="n.key" class="col-n" :style="{gridColumn: colOf(n.key)}">
        <span class="swatch" :style="{background: `var(--${n.key})`}"/>{{ $t(`${n.key}Short`) }}
      </span>
    </div>

    <ul class="foods">
      <FoodRow v-for="(food, iFood) in meal.foods" :key="iFood" :i-meal="iMeal" :i-food="iFood" :scale-max="scaleMax"/>
    </ul>

    <p v-if="!meal.foods.length" class="empty">{{ $t('emptyMeal') }}</p>

    <footer class="meal-foot">
      <button type="button" class="btn btn-ghost add" @click="onAdd">
        <AppIcon name="plus" :size="16" :stroke="2.4"/>{{ $t('addFood') }}
      </button>
      <div v-if="hasValues" class="totals" :aria-label="$t('mealNutrients')">
        <span v-for="n in NUTRIENTS" :key="n.key" class="num t" :style="{gridColumn: colOf(n.key)}">
          <span class="t-label"><span class="swatch" :style="{background: `var(--${n.key})`}"/>{{ $t(`${n.key}Short`) }}</span>
          {{ fmt(totals[n.key]) }}
        </span>
      </div>
    </footer>
  </section>
</template>

<script setup lang="ts">
import {useNutrients} from "~/composables/nutrients/useNutrients";
import {NUTRIENTS, type NutrientKey} from "~/consts/nutrients";

const props = defineProps<{ iMeal: number, scaleMax: number, canRemove: boolean }>()
defineEmits<{ (e: 'remove'): void }>()

const {t} = useI18n()
const {fmt} = useFormat()
const {meals, mealTotals, totalNutrients, onAddFood} = useNutrients()

const meal = computed(() => meals.value[props.iMeal])
const totals = computed(() => mealTotals.value[props.iMeal])
const hasValues = computed(() => NUTRIENTS.some(n => totals.value[n.key] >= 0))

const share = computed(() => {
  const day = Math.max(totalNutrients.value.energy, 0)
  if (day <= 0 || totals.value.energy <= 0 || meals.value.length < 2) return ''
  return t('percentOfDay', {n: fmt(Math.round((totals.value.energy / day) * 100))})
})

const colOf = (key: NutrientKey) => String(4 + NUTRIENTS.findIndex(n => n.key === key))

const onAdd = async () => {
  onAddFood(props.iMeal)
}
</script>

<style scoped lang="scss">
.meal {
  --food-cols: minmax(0, 1fr) 72px minmax(0, 156px) 60px 46px 46px 46px 46px 36px;
  background: var(--panel);
  border: 1px solid var(--rule);
  border-radius: var(--r-lg);
}

.meal-head {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 8px 10px 12px;
  border-bottom: 1px solid var(--rule);
}

.rtl .meal-head {
  padding: 10px 12px 10px 8px;
}

.name {
  flex: 1;
  min-width: 0;
}

.name-input {
  width: 100%;
  border: 1px solid transparent;
  border-radius: var(--r-sm);
  background: transparent;
  padding: 4px 6px;
  margin-inline-start: -6px;
  font-size: var(--fs-lg);
  font-weight: 700;
  transition: border-color 160ms var(--ease-out), background-color 160ms var(--ease-out);

  &:hover {
    background: var(--panel-2);
  }

  &:focus {
    outline: none;
    border-color: var(--focus);
    background: var(--panel);
  }
}

.meal-kcal {
  font-size: var(--fs-sm);
  color: var(--muted);
  white-space: nowrap;

  strong {
    font-size: var(--fs-md);
    color: var(--ink);
  }
}

.cols {
  display: grid;
  grid-template-columns: var(--food-cols);
  column-gap: 8px;
  padding: 8px 12px 4px;
  font-size: var(--fs-xs);
  font-weight: 600;
  color: var(--muted);
}

.col-food { grid-column: 1; }
.col-amount { grid-column: 2; }
.col-unit { grid-column: 3; }

.col-n {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 5px;
  white-space: nowrap;
}

.foods {
  list-style: none;
  margin: 0;
  padding: 0;
}

.empty {
  padding: 16px 12px 4px;
  font-size: var(--fs-sm);
  color: var(--muted);
}

.meal-foot {
  display: grid;
  grid-template-columns: var(--food-cols);
  align-items: center;
  column-gap: 8px;
  padding: 6px 12px 8px;
}

.add {
  grid-column: 1 / span 3;
  justify-self: start;
  margin-inline-start: -10px;
  color: var(--ink);
  font-weight: 700;
}

.totals {
  display: contents;
}

.t {
  text-align: end;
  font-weight: 700;
  font-size: var(--fs-sm);
}

.t-label {
  display: none;
}

@media (max-width: 639px) {
  .cols {
    display: none;
  }

  .meal-foot {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 6px;
    padding: 6px 12px 12px;
  }

  .add {
    align-self: flex-start;
  }

  .totals {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    padding-top: 8px;
    border-top: 1px dashed var(--rule);
  }

  .t {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }

  .t-label {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-weight: 400;
    color: var(--muted);
    font-size: var(--fs-xs);
  }
}
</style>

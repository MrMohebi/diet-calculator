<template>
  <li class="food-row" :class="{custom: isCustom, empty: isEmpty}">
    <div class="c-pick">
      <FoodPicker :model-value="food.fdc_id" @update:model-value="id => onChangeFood(iMeal, iFood, id)"/>
    </div>

    <!-- Custom food: a name, then totals typed by hand -->
    <template v-if="isCustom">
      <label class="c-name">
        <span class="sr-only">{{ $t('nameAndAmount') }}</span>
        <input v-model="food.customName" class="input" :placeholder="$t('nameAndAmountExample')"/>
      </label>
      <div v-for="group in groups" :key="group.name" :class="group.name === 'energy' ? 'c-energy-wrap' : 'c-macros'">
        <label v-for="n in group.items" :key="n.key" class="cell" :class="`c-${n.key}`">
          <span class="cell-label"><span class="swatch" :style="{background: `var(--${n.key})`}"/>{{ $t(`${n.key}Short`) }}</span>
          <NumberField
              :model-value="food.nutrientsIn100g[n.key]"
              :min="0"
              :max="n.key === 'energy' ? 20000 : 2000"
              class="cell-input"
              :aria-label="`${$t(n.key)} (${n.unit === 'kcal' ? $t('kcal') : $t('gramShort')})`"
              placeholder="0"
              @update:model-value="v => food.nutrientsIn100g[n.key] = v ?? -1"
          />
        </label>
      </div>
    </template>

    <!-- Nothing picked yet -->
    <p v-else-if="isEmpty" class="c-hint">{{ $t('pickFoodHint') }}</p>

    <!-- A FoodData Central food -->
    <template v-else>
      <label class="c-amount">
        <span class="sr-only">{{ $t('amount') }}</span>
        <NumberField v-model="food.amount" :min="0" :max="100000" :aria-invalid="!food.amount || food.amount <= 0"/>
      </label>
      <label class="c-unit">
        <span class="sr-only">{{ $t('unit') }}</span>
        <select v-model="food.selectedPortionId" class="select" :disabled="status === 'loading'" @change="onChangePortion(iMeal, iFood)">
          <option v-for="p in food.portions" :key="p.id" :value="p.id">{{ portionLabel(p) }}</option>
        </select>
      </label>

      <p v-if="status === 'error'" class="c-error" role="alert">
        {{ $t('nutrientsFailed') }}
        <button type="button" class="btn btn-ghost btn-sm" @click="loadFoodData(iMeal, iFood)">
          <AppIcon name="retry" :size="14"/>{{ $t('retry') }}
        </button>
      </p>
      <template v-else>
        <div v-for="group in groups" :key="group.name" :class="group.name === 'energy' ? 'c-energy-wrap' : 'c-macros'">
          <div v-for="n in group.items" :key="n.key" class="cell" :class="`c-${n.key}`">
            <span class="cell-label"><span class="swatch" :style="{background: `var(--${n.key})`}"/>{{ $t(`${n.key}Short`) }}</span>
            <span v-if="status === 'loading'" class="skeleton" aria-hidden="true"/>
            <span v-else class="cell-value num" :class="{unknown: values[n.key] < 0}" :title="values[n.key] < 0 ? $t('unknown') : undefined">
              {{ fmt(values[n.key]) }}<span class="sr-only"> {{ n.unit === 'kcal' ? $t('kcal') : $t('gramShort') }} {{ $t(n.key) }}</span>
            </span>
          </div>
        </div>
      </template>
    </template>

    <div class="c-remove">
      <button type="button" class="icon-btn danger" :aria-label="$t('removeFood')" @click="onRemoveFood(iMeal, iFood)">
        <AppIcon name="trash" :size="17"/>
      </button>
    </div>

    <span class="kbar" aria-hidden="true">
      <span :style="{width: `${kbarPct}%`}"/>
    </span>
  </li>
</template>

<script setup lang="ts">
import {useNutrients} from "~/composables/nutrients/useNutrients";
import {MACROS, NUTRIENTS} from "~/consts/nutrients";

const groups = [
  {name: 'energy', items: NUTRIENTS.filter(n => n.key === 'energy')},
  {name: 'macros', items: MACROS},
]

const props = defineProps<{ iMeal: number, iFood: number, scaleMax: number }>()

const {fmt} = useFormat()
const {
  meals, onChangeFood, onRemoveFood, onChangePortion, calculateFoodNutrients, statusOf, loadFoodData, portionLabel,
} = useNutrients()

const food = computed(() => meals.value[props.iMeal].foods[props.iFood])
const isCustom = computed(() => food.value.fdc_id === -1)
const isEmpty = computed(() => food.value.fdc_id === 0)
const status = computed(() => statusOf(props.iMeal, props.iFood))
const values = computed(() => calculateFoodNutrients(food.value))
const kbarPct = computed(() => props.scaleMax > 0 ? Math.min(100, (Math.max(values.value.energy, 0) / props.scaleMax) * 100) : 0)
</script>

<style scoped lang="scss">
.food-row {
  position: relative;
  display: grid;
  grid-template-columns: var(--food-cols);
  align-items: center;
  column-gap: 8px;
  padding: 8px 12px 10px;
  border-bottom: 1px solid var(--rule-soft);
}

.c-pick { grid-column: 1; min-width: 0; }
.c-amount { grid-column: 2; }
.c-unit { grid-column: 3; min-width: 0; }
.c-energy { grid-column: 4; }
.c-protein { grid-column: 5; }
.c-carbohydrate { grid-column: 6; }
.c-sugar { grid-column: 7; }
.c-fiber { grid-column: 8; }
.c-remove { grid-column: 9; justify-self: end; }
.c-name { grid-column: 2 / span 2; min-width: 0; }
.c-hint, .c-error { grid-column: 2 / span 7; }

.c-hint {
  font-size: var(--fs-sm);
  color: var(--faint);
}

.c-error {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--fs-sm);
  color: var(--danger);
  font-weight: 600;
}

.cell {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  min-width: 0;
}

// Desktop reads column headers; the swatch label is for phones.
.cell-label {
  display: none;
}

.cell-value {
  font-weight: 600;
  text-align: end;
}

.c-energy .cell-value {
  font-weight: 700;
}

.unknown {
  color: var(--faint);
  font-weight: 400;
}

.cell-input {
  min-height: 34px;
  padding: 0 6px;
  text-align: end;
  font-size: var(--fs-sm);
}

.skeleton {
  display: block;
  width: 70%;
  max-width: 40px;
  height: 10px;
  border-radius: 3px;
  background: linear-gradient(90deg, var(--rule-soft) 0%, var(--rule) 50%, var(--rule-soft) 100%);
  background-size: 200% 100%;
  animation: shimmer 1.1s linear infinite;
}

@keyframes shimmer {
  from { background-position: 100% 0; }
  to { background-position: -100% 0; }
}

// Calories on the day's scale: same length rule as the day panel.
.kbar {
  position: absolute;
  inset-inline: 12px;
  bottom: 3px;
  height: 3px;
  pointer-events: none;

  span {
    display: block;
    height: 100%;
    border-radius: 2px;
    background: var(--energy);
    opacity: 0.85;
    transition: width 260ms var(--ease-out);
  }
}

.c-energy-wrap,
.c-macros {
  display: contents;
}

// Phones: three lines per food.
@media (max-width: 639px) {
  .food-row {
    grid-template-columns: 84px minmax(0, 1fr) auto;
    grid-template-areas:
      "pick pick remove"
      "amount unit energy"
      "macros macros macros";
    row-gap: 8px;
    padding: 12px 12px 16px;
  }

  .c-pick { grid-area: pick; }
  .c-remove { grid-area: remove; }
  .c-amount { grid-area: amount; }
  .c-unit { grid-area: unit; }
  .c-name { grid-area: auto; grid-column: 1 / span 2; grid-row: 2; }
  .c-hint, .c-error { grid-area: auto; grid-column: 1 / -1; grid-row: 2; }

  .c-energy-wrap {
    display: block;
    grid-area: energy;
  }

  .c-energy {
    grid-column: auto;
  }

  .c-energy .cell-value {
    font-size: var(--fs-lg);
    min-width: 3em;
  }

  .c-energy .cell-input {
    width: 72px;
  }

  .c-macros {
    grid-area: macros;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 8px;
  }

  .c-macros .cell {
    grid-column: auto;
    justify-content: flex-start;
  }

  .custom .c-macros .cell {
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
  }

  .cell-label {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: var(--fs-xs);
    color: var(--muted);
    white-space: nowrap;
  }

  .c-energy .cell-label {
    display: none;
  }

  .kbar {
    bottom: 5px;
  }
}
</style>

<template>
  <div class="planner">
    <aside class="side">
      <TargetsPanel/>
      <div class="day-desktop">
        <DayPanel/>
      </div>
    </aside>

    <main class="main" id="main">
      <h1 class="sr-only">{{ $t('appName') }}</h1>
      <PlanBanner/>

      <MealCard
          v-for="(meal, iMeal) in meals"
          :key="iMeal"
          :i-meal="iMeal"
          :scale-max="scaleMax"
          :can-remove="meals.length > 1"
          @remove="removeMeal(iMeal)"
      />

      <button type="button" class="add-meal" @click="addMeal">
        <AppIcon name="plus" :size="18" :stroke="2.4"/>{{ $t('addMeal') }}
      </button>

      <p class="source">
        {{ $t('dataSource') }}
        <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noopener">FoodData Central (USDA)</a>
      </p>
    </main>

    <MobileDayBar/>
    <ShareDialog/>
  </div>
</template>

<script setup lang="ts">
import {useNutrients} from "~/composables/nutrients/useNutrients";
import {usePlans} from "~/composables/plans/usePlans";
import {useFoods} from "~/composables/foods/useFoods";
import {useTdee} from "~/composables/tdee/useTdee";
import {useToast} from "~/composables/useToast";

const {t} = useI18n()
const route = useRoute()
const {meals, onAddMeal, onRemoveMeal, restoreMeal, totalNutrients} = useNutrients()
const {getPlan} = usePlans()
const {getFoods} = useFoods()
const {requiredCalories} = useTdee()
const {show} = useToast()

// One scale for every calorie bar: the target sits at 80% of the width.
const scaleMax = computed(() => {
  if (requiredCalories.value) return Math.max(requiredCalories.value / 0.8, totalNutrients.value.energy)
  return Math.max(totalNutrients.value.energy, 1)
})

const addMeal = async () => {
  onAddMeal()
  await nextTick()
  const cards = document.querySelectorAll<HTMLElement>('.meal')
  const last = cards[cards.length - 1]
  last?.scrollIntoView({behavior: 'smooth', block: 'center'})
  last?.querySelector<HTMLInputElement>('.name-input')?.focus({preventScroll: true})
}

const removeMeal = (index: number) => {
  const removed = onRemoveMeal(index)
  if (!removed) return
  show({
    tone: 'info',
    message: t('mealRemoved', {name: removed.mealName || t('untitledMeal')}),
    actionLabel: t('undo'),
    action: () => restoreMeal(index, removed),
  }, 6000)
}

onMounted(() => {
  getFoods()
  const planId = Number(route.query.planId)
  if (planId > 0) {
    getPlan(planId)
  }
})
</script>

<style scoped lang="scss">
.planner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  grid-template-areas: "main side";
  gap: 24px;
  align-items: start;
  max-width: 1240px;
  margin: 0 auto;
  padding: 24px 20px 48px;
}

.main {
  grid-area: main;
  display: grid;
  gap: 16px;
  min-width: 0;
}

.side {
  grid-area: side;
  position: sticky;
  top: calc(var(--header-h) + 16px);
  display: grid;
  gap: 16px;
  max-height: calc(100dvh - var(--header-h) - 32px);
  overflow-y: auto;
  scrollbar-width: thin;
  border-radius: var(--r-lg);
}

.add-meal {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 52px;
  border: 1.5px dashed #b9baae;
  border-radius: var(--r-lg);
  background: transparent;
  color: var(--ink-2);
  font-weight: 700;
  transition: background-color 160ms var(--ease-out), border-color 160ms var(--ease-out), color 160ms var(--ease-out);

  &:hover {
    background: var(--panel);
    border-color: var(--walnut);
    color: var(--ink);
  }
}

.source {
  font-size: var(--fs-xs);
  color: var(--muted);
  text-align: center;
}

@media (max-width: 899px) {
  .planner {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "side" "main";
    gap: 12px;
    padding: 12px 12px calc(110px + env(safe-area-inset-bottom));
  }

  .side {
    position: static;
    max-height: none;
    overflow: visible;
  }

  .day-desktop {
    display: none;
  }

  .main {
    gap: 12px;
  }
}
</style>

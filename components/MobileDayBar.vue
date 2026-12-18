<template>
  <div class="daybar-wrap">
    <Transition name="fade">
      <div v-if="open" class="backdrop" @click="open = false"/>
    </Transition>

    <Transition name="sheet">
      <div v-if="open" id="day-sheet" class="sheet" role="dialog" aria-modal="true" :aria-label="$t('dayTotal')" @keydown.esc="open = false">
        <button type="button" class="grab" :aria-label="$t('close')" @click="open = false">
          <span/>
        </button>
        <DayPanel/>
      </div>
    </Transition>

    <button type="button" class="daybar" :aria-expanded="open" aria-controls="day-sheet" @click="open = !open">
      <span class="line">
        <span class="figures num">
          <strong>{{ hasAnyFood ? fmt(Math.max(totalNutrients.energy, 0)) : '—' }}</strong>
          <span v-if="requiredCalories"> / {{ fmt(requiredCalories) }}</span>
          {{ $t('kcal') }}
        </span>
        <span class="macros num">
          <span><span class="swatch" :style="{background: 'var(--protein)'}"/>{{ fmt(Math.max(totalNutrients.protein, 0)) }}&nbsp;{{ $t('gramShort') }}</span>
          <AppIcon :name="open ? 'chevron-down' : 'chevron-up'" :size="18"/>
        </span>
      </span>
      <SpiceScale nutrient="energy" size="sm" :segments="mealShares('energy')" :target="requiredCalories" aria-hidden="true"/>
    </button>
  </div>
</template>

<script setup lang="ts">
import {useNutrients} from "~/composables/nutrients/useNutrients";
import {useTdee} from "~/composables/tdee/useTdee";
import {usePlans} from "~/composables/plans/usePlans";

const {fmt} = useFormat()
const {totalNutrients, mealShares, hasAnyFood} = useNutrients()
const {requiredCalories} = useTdee()
const {shareOpen} = usePlans()

const open = ref(false)

// Opening the share dialog from the sheet hands focus over to it.
watch(shareOpen, (v) => {
  if (v) open.value = false
})

watch(open, (v) => {
  document.documentElement.style.overflow = v ? 'hidden' : ''
})
</script>

<style scoped lang="scss">
.daybar-wrap {
  display: none;
}

@media (max-width: 899px) {
  .daybar-wrap {
    display: block;
  }
}

.daybar {
  position: fixed;
  z-index: 60;
  inset-inline: 0;
  bottom: 0;
  display: grid;
  gap: 6px;
  width: 100%;
  padding: 12px 16px calc(10px + env(safe-area-inset-bottom));
  border: 0;
  border-radius: var(--r-lg) var(--r-lg) 0 0;
  background: var(--walnut);
  color: var(--on-walnut);
  text-align: start;
  box-shadow: 0 -8px 24px -12px rgba(43, 33, 28, 0.5);
}

.line {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
}

.figures {
  font-size: var(--fs-sm);
  color: var(--on-walnut-muted);

  strong {
    font-size: var(--fs-2xl);
    font-weight: 700;
    color: var(--on-walnut);
    letter-spacing: -0.02em;
  }
}

.macros {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  font-size: var(--fs-sm);
  font-weight: 600;

  > span {
    display: inline-flex;
    align-items: center;
    gap: 5px;
  }
}

.backdrop {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: rgba(35, 27, 23, 0.45);
}

.sheet {
  position: fixed;
  z-index: 71;
  inset-inline: 0;
  bottom: 0;
  max-height: 88dvh;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--walnut);
  border-radius: var(--r-lg) var(--r-lg) 0 0;
  padding-bottom: env(safe-area-inset-bottom);

  :deep(.day) {
    border-radius: 0;
    padding-top: 4px;
  }
}

.grab {
  display: grid;
  place-items: center;
  width: 100%;
  height: 24px;
  border: 0;
  background: transparent;

  span {
    width: 40px;
    height: 4px;
    border-radius: 2px;
    background: var(--walnut-3);
  }
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 200ms var(--ease-out);
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.sheet-enter-active, .sheet-leave-active {
  transition: transform 260ms var(--ease-out);
}

.sheet-enter-from, .sheet-leave-to {
  transform: translateY(100%);
}
</style>

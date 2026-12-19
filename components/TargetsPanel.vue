<template>
  <section class="targets" :class="{open}" aria-labelledby="targets-title">
    <button type="button" class="toggle" :aria-expanded="open" aria-controls="targets-body" @click="open = !open">
      <span class="toggle-text">
        <h2 id="targets-title">{{ $t('yourTargets') }}</h2>
        <span v-if="isComplete" class="summary num">
          {{ fmt(requiredCalories) }} {{ $t('kcal') }} · {{ $t('protein') }} {{ $t('range', {from: fmt(requiredProtein?.[0]), to: fmt(requiredProtein?.[1])}) }} {{ $t('gramShort') }}
        </span>
        <span v-else class="summary prompt">{{ $t('enterBodyData') }}</span>
      </span>
      <AppIcon :name="open ? 'chevron-up' : 'chevron-down'" class="chev"/>
    </button>

    <div id="targets-body" class="body">
      <fieldset class="sex">
        <legend class="field-label">{{ $t('sex') }}</legend>
        <div class="segmented" role="radiogroup">
          <label v-for="opt in sexOptions" :key="opt" :class="{checked: gender === opt}">
            <input v-model="gender" type="radio" name="sex" :value="opt" class="sr-only"/>
            {{ $t(opt) }}
          </label>
        </div>
      </fieldset>

      <div class="grid3">
        <label class="field">
          <span class="field-label">{{ $t('age') }}</span>
          <span class="with-unit">
            <NumberField v-model="age" :min="1" :max="110" :placeholder="'25'"/>
            <span class="unit">{{ $t('years') }}</span>
          </span>
        </label>
        <label class="field">
          <span class="field-label">{{ $t('height') }}</span>
          <span class="with-unit">
            <NumberField v-model="height" :min="50" :max="250" :placeholder="'175'"/>
            <span class="unit">{{ $t('cm') }}</span>
          </span>
        </label>
        <label class="field">
          <span class="field-label">{{ $t('weight') }}</span>
          <span class="with-unit">
            <NumberField v-model="weight" :min="20" :max="300" :placeholder="'70'"/>
            <span class="unit">{{ $t('kg') }}</span>
          </span>
        </label>
      </div>

      <label class="field">
        <span class="field-label">{{ $t('gymKC') }}</span>
        <span class="with-unit">
          <NumberField v-model="gymKC" :min="0" :max="5000" :placeholder="'0'"/>
          <span class="unit">{{ $t('kcal') }}</span>
        </span>
        <span class="field-hint">{{ $t('gymKCHint') }}</span>
      </label>

      <dl v-if="isComplete" class="results">
        <div>
          <dt>{{ $t('dailyRequiredCalories') }}</dt>
          <dd class="num"><strong>{{ fmt(requiredCalories) }}</strong> {{ $t('kcal') }}</dd>
          <dd class="how num">{{ $t('bmrPlusWorkout', {bmr: fmt(tdee?.bmr), workout: fmt(gymKC ?? 0)}) }}</dd>
        </div>
        <div>
          <dt>{{ $t('dailyRequiredProteins') }}</dt>
          <dd class="num"><strong>{{ $t('range', {from: fmt(requiredProtein?.[0]), to: fmt(requiredProtein?.[1])}) }}</strong> {{ $t('gramShort') }}</dd>
          <dd class="how">{{ $t('proteinFactor') }}</dd>
        </div>
      </dl>
      <p v-else class="incomplete">{{ $t('targetsIncomplete') }}</p>

      <button v-if="hasInput" type="button" class="btn btn-ghost btn-sm clear" @click="resetTdee">
        {{ $t('clearBodyData') }}
      </button>
    </div>
  </section>
</template>

<script setup lang="ts">
import {useTdee} from "~/composables/tdee/useTdee";

const {fmt} = useFormat()
const {gender, age, height, weight, gymKC, tdee, isComplete, requiredCalories, requiredProtein, resetTdee} = useTdee()

const sexOptions = ['male', 'female'] as const
const hasInput = computed(() => !!(gender.value || age.value || height.value || weight.value || gymKC.value))

// The panel folds to a one-line summary once targets exist.
const open = ref(!isComplete.value)
</script>

<style scoped lang="scss">
.targets {
  background: var(--panel);
  border: 1px solid var(--rule);
  border-radius: var(--r-lg);
}

h2 {
  font-size: var(--fs-md);
  font-weight: 700;
}

.sex {
  border: 0;
  margin: 0;
  padding: 0;
  min-width: 0;

  legend {
    padding: 0;
    margin-bottom: 4px;
  }
}

.segmented {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 3px;
  border-radius: var(--r-sm);
  background: var(--panel-2);
  border: 1px solid var(--rule);

  label {
    display: grid;
    place-items: center;
    min-height: 34px;
    border-radius: 4px;
    font-weight: 600;
    color: var(--muted);
    cursor: pointer;
    transition: background-color 160ms var(--ease-out), color 160ms var(--ease-out);

    &:hover {
      color: var(--ink);
    }

    &.checked {
      background: var(--walnut);
      color: var(--on-walnut);
    }

    &:focus-within {
      outline: 2px solid var(--focus);
      outline-offset: 1px;
    }
  }
}

.grid3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.with-unit {
  position: relative;
  display: block;

  :deep(.input) {
    padding-inline-end: 40px;
  }

  .unit {
    position: absolute;
    inset-inline-end: 10px;
    top: 50%;
    transform: translateY(-50%);
    font-size: var(--fs-xs);
    color: var(--muted);
    pointer-events: none;
  }
}

.results {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 2px 0 0;
  padding: 14px 0 0;
  border-top: 1px solid var(--rule-soft);

  dt {
    font-size: var(--fs-xs);
    color: var(--muted);
    font-weight: 600;
  }

  dd {
    margin: 2px 0 0;
    font-size: var(--fs-sm);
    color: var(--ink-2);
  }

  strong {
    font-size: var(--fs-xl);
    color: var(--ink);
    font-weight: 700;
  }

  .how {
    font-size: var(--fs-xs);
    color: var(--muted);
  }
}

.incomplete {
  font-size: var(--fs-sm);
  color: var(--muted);
  padding-top: 12px;
  border-top: 1px solid var(--rule-soft);
}

.clear {
  justify-self: start;
  margin-inline-start: -10px;
  color: var(--muted);
}

// Folds to a one-line summary once targets exist.
.toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  padding: 14px 16px;
  border: 0;
  background: none;
  text-align: start;
  border-radius: var(--r-lg);
}

.toggle-text {
  display: grid;
  gap: 2px;
  min-width: 0;
}

.summary {
  font-size: var(--fs-sm);
  color: var(--ink-2);

  &.prompt {
    color: var(--energy-ink);
    font-weight: 600;
  }
}

.chev {
  color: var(--muted);
}

.body {
  display: none;
  gap: 14px;
  padding: 0 16px 16px;
}

.open .body {
  display: grid;
}

.toggle:hover .chev {
  color: var(--ink);
}
</style>

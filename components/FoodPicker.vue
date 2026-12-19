<template>
  <div ref="root" class="picker" :class="{open, 'drop-up': dropUp}">
    <button
        ref="trigger"
        type="button"
        class="trigger"
        :class="{empty: modelValue === 0}"
        aria-haspopup="listbox"
        :aria-expanded="open"
        :aria-label="triggerLabel"
        :title="modelValue > 0 ? selectedLabel : undefined"
        @click="toggle"
    >
      <span class="trigger-text">{{ selectedLabel }}</span>
      <AppIcon name="chevron-down" :size="16" class="chev"/>
    </button>

    <Teleport to="body" :disabled="!isSheet">
      <div v-if="open && isSheet" class="backdrop" @click="close()"/>
      <div v-if="open" ref="panel" class="panel" :class="{sheet: isSheet}" @keydown="onKeydown">
        <div class="sheet-head" v-if="isSheet">
          <span>{{ $t('chooseFood') }}</span>
          <button type="button" class="icon-btn" :aria-label="$t('close')" @click="close()">
            <AppIcon name="close"/>
          </button>
        </div>
        <div class="search">
          <AppIcon name="search" :size="16" class="search-icon"/>
          <input
              ref="searchInput"
              v-model="query"
              class="search-input"
              type="search"
              role="combobox"
              :aria-expanded="true"
              :aria-controls="listId"
              :aria-activedescendant="activeId"
              :placeholder="$t('searchFoods')"
              autocomplete="off"
              enterkeyhint="done"
          />
        </div>
        <ul :id="listId" ref="list" class="options" role="listbox" :aria-label="$t('chooseFood')">
          <li
              v-for="(opt, i) in options"
              :id="`${listId}-${i}`"
              :key="opt.id"
              role="option"
              class="option"
              :class="{active: i === active, selected: opt.id === modelValue, custom: opt.id === -1}"
              :aria-selected="opt.id === modelValue"
              @click="choose(opt.id)"
              @mousemove="active = i"
          >
            <span class="opt-main">{{ opt.main }}</span>
            <span class="opt-sub">{{ opt.sub }}</span>
            <AppIcon v-if="opt.id === modelValue" name="check" :size="16" class="opt-check"/>
          </li>
          <li v-if="options.length === 1" class="no-results" role="presentation">
            {{ $t('noFoodsFound', {q: query}) }}
          </li>
        </ul>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import {useFoods} from "~/composables/foods/useFoods";

const props = defineProps<{ modelValue: number }>()
const emit = defineEmits<{ (e: 'update:modelValue', value: number): void }>()

const {t, locale} = useI18n()
const {searchFoods, foodName} = useFoods()

const open = ref(false)
const query = ref('')
const active = ref(0)
const dropUp = ref(false)
const isSheet = ref(false)
const root = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const panel = ref<HTMLElement>()
const list = ref<HTMLElement>()
const searchInput = ref<HTMLInputElement>()
const listId = `food-list-${Math.random().toString(36).slice(2, 8)}`

const selectedLabel = computed(() => {
  if (props.modelValue === -1) return t('customFood')
  if (props.modelValue > 0) return foodName(props.modelValue) || t('chooseFood')
  return t('chooseFood')
})
const triggerLabel = computed(() => `${t('food')}: ${selectedLabel.value}`)

const options = computed(() => {
  const custom = {id: -1, main: t('customFood'), sub: t('customFoodHint')}
  const foods = searchFoods(query.value).map(f => ({
    id: f.fdc_id,
    main: locale.value === 'fa' ? f.name_fa : f.name_en,
    sub: locale.value === 'fa' ? f.name_en : f.name_fa,
  }))
  return [custom, ...foods]
})

const activeId = computed(() => `${listId}-${active.value}`)

watch(query, () => {
  // Jump to the first real match while searching.
  active.value = query.value && options.value.length > 1 ? 1 : 0
})

const openPanel = async () => {
  isSheet.value = window.matchMedia('(max-width: 639px)').matches
  if (!isSheet.value && trigger.value) {
    const rect = trigger.value.getBoundingClientRect()
    const below = window.innerHeight - rect.bottom
    dropUp.value = below < 340 && rect.top > below
  }
  query.value = ''
  const selectedIndex = options.value.findIndex(o => o.id === props.modelValue)
  active.value = selectedIndex >= 0 ? selectedIndex : 1
  open.value = true
  await nextTick()
  searchInput.value?.focus({preventScroll: true})
  scrollActiveIntoView()
}

const close = (refocus = true) => {
  open.value = false
  if (refocus) trigger.value?.focus({preventScroll: true})
}

const toggle = () => (open.value ? close() : openPanel())

const choose = (id: number) => {
  if (id !== props.modelValue) emit('update:modelValue', id)
  close()
}

const scrollActiveIntoView = () => {
  nextTick(() => {
    list.value?.querySelector('.option.active')?.scrollIntoView({block: 'nearest'})
  })
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    active.value = Math.min(options.value.length - 1, active.value + 1)
    scrollActiveIntoView()
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    active.value = Math.max(0, active.value - 1)
    scrollActiveIntoView()
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const opt = options.value[active.value]
    if (opt) choose(opt.id)
  } else if (e.key === 'Escape') {
    e.preventDefault()
    close()
  } else if (e.key === 'Tab') {
    close(false)
  }
}

const onPointerDown = (e: PointerEvent) => {
  if (!open.value || isSheet.value) return
  const target = e.target as Node
  if (!root.value?.contains(target)) close(false)
}

onMounted(() => document.addEventListener('pointerdown', onPointerDown))
onBeforeUnmount(() => document.removeEventListener('pointerdown', onPointerDown))
</script>

<style scoped lang="scss">
.picker {
  position: relative;
  min-width: 0;
}

.trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  min-height: 40px;
  padding: 0 10px 0 12px;
  border-radius: var(--r-sm);
  border: 1px solid var(--rule);
  background: var(--panel);
  text-align: start;
  font-weight: 600;
  transition: border-color 160ms var(--ease-out), box-shadow 160ms var(--ease-out);

  &:hover {
    border-color: #c3c4bb;
  }

  &.empty {
    color: var(--muted);
    font-weight: 400;
    border-style: dashed;
    border-color: #bfc0b6;
  }

  .open & {
    border-color: var(--focus);
    box-shadow: 0 0 0 3px rgba(184, 110, 0, 0.18);
  }
}

.rtl .trigger {
  padding: 0 12px 0 10px;
}

.trigger-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  padding-block: 6px;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

.chev {
  color: var(--muted);
}

.panel {
  position: absolute;
  z-index: 40;
  top: calc(100% + 6px);
  inset-inline-start: 0;
  width: max(100%, 340px);
  max-width: calc(100vw - 32px);
  background: var(--panel);
  border: 1px solid var(--rule);
  border-radius: var(--r-md);
  box-shadow: var(--shadow-pop);
  overflow: hidden;
  animation: pop 160ms var(--ease-out);

  .drop-up & {
    top: auto;
    bottom: calc(100% + 6px);
  }
}

@keyframes pop {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
}

.search {
  position: relative;
  border-bottom: 1px solid var(--rule-soft);
}

.search-icon {
  position: absolute;
  inset-inline-start: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--muted);
}

.search-input {
  width: 100%;
  height: 44px;
  border: 0;
  padding: 0 12px 0 36px;
  background: transparent;
  font-size: var(--fs-md);

  &:focus {
    outline: none;
  }

  &::placeholder {
    color: var(--faint);
  }

  &::-webkit-search-cancel-button {
    appearance: none;
  }
}

.rtl .search-input {
  padding: 0 36px 0 12px;
}

.options {
  list-style: none;
  margin: 0;
  padding: 4px;
  max-height: 300px;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.option {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  column-gap: 8px;
  padding: 7px 10px;
  border-radius: var(--r-sm);
  cursor: pointer;

  &.active {
    background: var(--panel-2);
    box-shadow: inset 0 0 0 1px var(--rule);
  }

  &.selected .opt-main {
    font-weight: 700;
  }

  &.custom {
    margin-bottom: 4px;

    .opt-main {
      color: var(--energy-ink);
      font-weight: 700;
    }
  }
}

.opt-main {
  grid-column: 1;
  font-size: var(--fs-md);
}

.opt-sub {
  grid-column: 1;
  font-size: var(--fs-xs);
  color: var(--muted);
}

.opt-check {
  grid-column: 2;
  grid-row: 1 / span 2;
  color: var(--fiber-ink);
}

.no-results {
  padding: 12px 10px;
  font-size: var(--fs-sm);
  color: var(--muted);
}

// Phone bottom sheet
.backdrop {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(35, 27, 23, 0.45);
  animation: fade 160ms var(--ease-out);
}

@keyframes fade {
  from {
    opacity: 0;
  }
}

.panel.sheet {
  position: fixed;
  z-index: 91;
  top: auto;
  bottom: 0;
  inset-inline: 0;
  width: 100%;
  max-width: none;
  max-height: 78dvh;
  display: flex;
  flex-direction: column;
  border-radius: var(--r-lg) var(--r-lg) 0 0;
  padding-bottom: env(safe-area-inset-bottom);
  animation: rise 220ms var(--ease-out);

  .options {
    max-height: none;
    flex: 1;
  }

  .search-input {
    height: 48px;
  }
}

@keyframes rise {
  from {
    transform: translateY(24px);
    opacity: 0;
  }
}

.sheet-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 8px 4px 16px;
  font-weight: 700;
}

.rtl .sheet-head {
  padding: 8px 16px 4px 8px;
}
</style>

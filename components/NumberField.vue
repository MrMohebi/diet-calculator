<template>
  <input
      ref="inputEl"
      class="input num"
      type="text"
      inputmode="decimal"
      autocomplete="off"
      :value="text"
      v-bind="$attrs"
      @input="onInput"
      @blur="onBlur"
  />
</template>

<script setup lang="ts">
import {parseLocaleNumber} from "~/composables/useFormat";

defineOptions({inheritAttrs: false})

const props = defineProps<{
  modelValue: number | undefined | null
  min?: number
  max?: number
}>()
const emit = defineEmits<{ (e: 'update:modelValue', value: number | undefined): void }>()

const show = (value: number | undefined | null) =>
    value === undefined || value === null || value < 0 ? '' : String(value)

const text = ref(show(props.modelValue))
const inputEl = ref<HTMLInputElement>()

// Follow outside changes (reset, loading a plan) without fighting the user's typing.
watch(() => props.modelValue, (value) => {
  if (parseLocaleNumber(text.value) !== value) {
    text.value = show(value)
  }
})

const clamp = (value: number) => {
  let v = value
  if (props.min !== undefined) v = Math.max(props.min, v)
  if (props.max !== undefined) v = Math.min(props.max, v)
  return v
}

const onInput = (event: Event) => {
  text.value = (event.target as HTMLInputElement).value
  const parsed = parseLocaleNumber(text.value)
  if (parsed === undefined || parsed < 0) {
    emit('update:modelValue', undefined)
  } else {
    emit('update:modelValue', props.max !== undefined ? Math.min(props.max, parsed) : parsed)
  }
}

const onBlur = () => {
  const parsed = parseLocaleNumber(text.value)
  if (parsed === undefined) {
    text.value = ''
    return
  }
  const clamped = clamp(parsed)
  text.value = String(clamped)
  if (clamped !== props.modelValue) emit('update:modelValue', clamped)
}

defineExpose({focus: () => inputEl.value?.focus()})
</script>

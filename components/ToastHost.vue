<template>
  <div class="toasts" aria-live="polite" role="status">
    <TransitionGroup name="toast">
      <div v-for="toast in toasts" :key="toast.id" class="toast" :class="toast.tone">
        <AppIcon v-if="toast.tone === 'success'" name="check" :size="16" class="icon"/>
        <AppIcon v-else-if="toast.tone === 'error'" name="info" :size="16" class="icon"/>
        <span class="msg">{{ toast.message }}</span>
        <button v-if="toast.action" type="button" class="action" @click="toast.action(); dismiss(toast.id)">
          {{ toast.actionLabel }}
        </button>
        <button type="button" class="x" :aria-label="$t('close')" @click="dismiss(toast.id)">
          <AppIcon name="close" :size="14"/>
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import {useToast} from "~/composables/useToast";

const {toasts, dismiss} = useToast()
</script>

<style scoped lang="scss">
.toasts {
  position: fixed;
  z-index: 200;
  top: calc(var(--header-h) + env(safe-area-inset-top) + 12px);
  left: 50%;
  transform: translateX(-50%);
  display: grid;
  gap: 8px;
  width: min(440px, calc(100vw - 24px));
  pointer-events: none;
}

.toast {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 8px 10px 14px;
  border-radius: var(--r-md);
  background: var(--walnut);
  color: var(--on-walnut);
  box-shadow: var(--shadow-pop);
  font-size: var(--fs-sm);
  font-weight: 600;
  pointer-events: auto;

  &.success .icon { color: #b9d98f; }
  &.error .icon { color: #f19aa0; }
}

.rtl .toast {
  padding: 10px 14px 10px 8px;
}

.msg {
  flex: 1;
}

.action {
  border: 0;
  background: transparent;
  color: var(--accent);
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 4px;

  &:hover {
    background: var(--walnut-2);
  }
}

.x {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--on-walnut-muted);

  &:hover {
    background: var(--walnut-2);
    color: var(--on-walnut);
  }
}

.toast-enter-active,
.toast-leave-active {
  transition: opacity 200ms var(--ease-out), transform 200ms var(--ease-out);
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>

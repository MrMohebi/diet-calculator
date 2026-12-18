<template>
  <div class="shell">
    <a href="#main" class="skip">{{ $t('skipToContent') }}</a>
    <AppHeader/>
    <slot/>
    <ToastHost/>
  </div>
</template>

<style scoped lang="scss">
.shell {
  min-height: 100dvh;
}

.skip {
  position: absolute;
  z-index: 100;
  top: -100px;
  inset-inline-start: 12px;
  padding: 8px 12px;
  border-radius: var(--r-sm);
  background: var(--accent);
  color: var(--walnut);
  font-weight: 700;

  &:focus {
    top: 8px;
  }
}
</style>

<template>
  <dialog ref="dialog" class="share" aria-labelledby="share-title" @close="shareOpen = false" @click="onBackdrop">
    <div class="box">
      <header class="head">
        <h2 id="share-title">{{ step === 'form' ? $t('sharePlan') : $t('linkReady') }}</h2>
        <button type="button" class="icon-btn" :aria-label="$t('close')" @click="close">
          <AppIcon name="close"/>
        </button>
      </header>

      <form v-if="step === 'form'" class="body" novalidate @submit.prevent="submit">
        <p class="lead">{{ $t('shareLead') }}</p>
        <label class="field">
          <span class="field-label">{{ $t('title') }}</span>
          <input v-model="form.title" class="input" maxlength="80" :aria-invalid="tried && !titleOk"
                 :placeholder="$t('titlePlaceholder')" autocomplete="off"/>
          <span v-if="tried && !titleOk" class="field-error">{{ $t('min3') }}</span>
        </label>
        <label class="field">
          <span class="field-label">{{ $t('author') }}</span>
          <input v-model="form.author" class="input" maxlength="60" :aria-invalid="tried && !authorOk"
                 :placeholder="$t('authorPlaceholder')" autocomplete="name"/>
          <span v-if="tried && !authorOk" class="field-error">{{ $t('min3') }}</span>
        </label>
        <label class="field">
          <span class="field-label">{{ $t('description') }} <span class="optional">{{ $t('optional') }}</span></span>
          <textarea v-model="form.details" class="input" maxlength="600" :placeholder="$t('detailsPlaceholder')"/>
        </label>
        <div class="foot">
          <button type="button" class="btn btn-quiet" @click="close">{{ $t('cancel') }}</button>
          <button type="submit" class="btn btn-primary" :disabled="sharePlanLoading">
            <span v-if="sharePlanLoading" class="spinner" aria-hidden="true"/>
            {{ sharePlanLoading ? $t('saving') : $t('createLink') }}
          </button>
        </div>
      </form>

      <div v-else class="body">
        <p class="lead">{{ $t('linkLead') }}</p>
        <div class="link-row">
          <input class="input num link" :value="planLink" readonly dir="ltr" :aria-label="$t('planLink')" @focus="e => (e.target as HTMLInputElement).select()"/>
          <button type="button" class="btn btn-primary" @click="copy">
            <AppIcon :name="copied ? 'check' : 'copy'" :size="16"/>{{ copied ? $t('copied') : $t('copy') }}
          </button>
        </div>
        <div class="targets">
          <a class="btn btn-quiet" :href="`https://t.me/share/url?url=${enc}&text=${encText}`" target="_blank" rel="noopener">Telegram</a>
          <a class="btn btn-quiet" :href="`https://wa.me/?text=${encText}%20${enc}`" target="_blank" rel="noopener">WhatsApp</a>
          <a class="btn btn-quiet" :href="`https://x.com/intent/post?url=${enc}&text=${encText}`" target="_blank" rel="noopener">X</a>
          <button v-if="canNativeShare" type="button" class="btn btn-quiet" @click="nativeShare">
            <AppIcon name="send" :size="16"/>{{ $t('more') }}
          </button>
        </div>
      </div>
    </div>
  </dialog>
</template>

<script setup lang="ts">
import {usePlans} from "~/composables/plans/usePlans";
import {useToast} from "~/composables/useToast";

const {t} = useI18n()
const {shareOpen, sharePlan, sharePlanLoading, planLink} = usePlans()
const {show} = useToast()

const dialog = ref<HTMLDialogElement>()
const step = ref<'form' | 'done'>('form')
const tried = ref(false)
const copied = ref(false)
const form = reactive({title: '', author: '', details: ''})

const titleOk = computed(() => form.title.trim().length >= 3)
const authorOk = computed(() => form.author.trim().length >= 3)
const enc = computed(() => encodeURIComponent(planLink.value))
const encText = computed(() => encodeURIComponent(form.title.trim() || t('appName')))
const canNativeShare = computed(() => typeof navigator !== 'undefined' && !!navigator.share)

watch(shareOpen, (open) => {
  if (open && !dialog.value?.open) {
    step.value = 'form'
    tried.value = false
    copied.value = false
    dialog.value?.showModal()
  } else if (!open && dialog.value?.open) {
    dialog.value.close()
  }
})

const close = () => {
  shareOpen.value = false
}

// Clicking the dimmed area outside the box closes the dialog.
const onBackdrop = (e: MouseEvent) => {
  if (e.target === dialog.value) close()
}

const submit = async () => {
  tried.value = true
  if (!titleOk.value || !authorOk.value) return
  if (await sharePlan(form)) {
    step.value = 'done'
  }
}

const copy = async () => {
  try {
    await navigator.clipboard.writeText(planLink.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    show({tone: 'error', message: t('copyFailed')})
  }
}

const nativeShare = () => {
  navigator.share({title: form.title, url: planLink.value}).catch(() => undefined)
}
</script>

<style scoped lang="scss">
.share {
  width: min(460px, calc(100vw - 24px));
  max-height: calc(100dvh - 24px);
  padding: 0;
  border: 0;
  border-radius: var(--r-lg);
  background: var(--panel);
  color: var(--ink);
  box-shadow: var(--shadow-pop);

  &::backdrop {
    background: rgba(35, 27, 23, 0.5);
  }

  &[open] {
    animation: dialog-in 200ms var(--ease-out);
  }
}

@keyframes dialog-in {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.98);
  }
}

.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 10px 0 20px;

  h2 {
    font-size: var(--fs-xl);
    font-weight: 700;
  }
}

.rtl .head {
  padding: 14px 20px 0 10px;
}

.body {
  display: grid;
  gap: 14px;
  padding: 10px 20px 20px;
}

.lead {
  font-size: var(--fs-sm);
  color: var(--muted);
}

.optional {
  font-weight: 400;
  color: var(--muted);
}

.foot {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 4px;
}

.link-row {
  display: flex;
  gap: 8px;
}

.link {
  flex: 1;
  min-width: 0;
  font-size: var(--fs-sm);
}

.targets {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  .btn {
    flex: 1;
    text-decoration: none;
  }
}

.spinner {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  border: 2px solid currentColor;
  border-inline-end-color: transparent;
  animation: spin 700ms linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>

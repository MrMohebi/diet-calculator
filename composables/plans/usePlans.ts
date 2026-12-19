import clonedeep from 'lodash.clonedeep'
import {useDBStore} from "~/composables/db/db.store";
import {useNutrients} from "~/composables/nutrients/useNutrients";
import {useToast} from "~/composables/useToast";
import type {IPlan} from "~/composables/plans/plans.interface";
import {usePlansStore} from "~/composables/plans/plans.store";
import {useNutrientsStore} from "~/composables/nutrients/nutrients.store";

export const usePlans = () => {
  const dbStore = useDBStore()
  const {supabase, dBName} = storeToRefs(dbStore)
  const plansStore = usePlansStore()
  const {selectedPlan} = storeToRefs(plansStore)
  const nutrientsStore = useNutrientsStore()
  const {locale, t} = useI18n()
  const {meals, hasAnyFood} = useNutrients()
  const {show} = useToast()

  const shareOpen = useState('shareOpen', () => false)
  const savedPlanId = useState('savedPlanId', () => -1)
  const sharePlanLoading = ref(false)
  const loadingPlan = useState('loadingPlan', () => false)

  const planLink = computed(() => {
    if (savedPlanId.value <= 0 || typeof window === 'undefined') return ''
    return `${window.location.origin}${window.location.pathname}?planId=${savedPlanId.value}`
  })

  const ensureClient = () => {
    if (supabase.value == null) {
      dbStore.initSupabase()
    }
    return supabase.value
  }

  const sharePlan = async (form: { title: string, author: string, details: string }): Promise<boolean> => {
    if (!hasAnyFood.value) {
      show({tone: 'error', message: t('shareNeedsFood')})
      return false
    }
    const client = ensureClient()
    if (!client) {
      show({tone: 'error', message: t('shareFailed')})
      return false
    }

    sharePlanLoading.value = true
    const {error, data} = await client.from(dBName.value).insert({
      title: form.title.trim(),
      lang: locale.value,
      author: form.author.trim(),
      details: form.details.trim(),
      meals: meals.value
    } as IPlan).select()
    sharePlanLoading.value = false

    if (error == null && !!data && data.length > 0) {
      savedPlanId.value = data[0]['id']
      show({tone: 'success', message: t('savedSuccessfully')})
      return true
    }
    console.error(error)
    show({tone: 'error', message: `${t('shareFailed')} ${error?.message ?? ''}`.trim()})
    return false
  }

  const getPlan = async (id: number): Promise<void> => {
    const client = ensureClient()
    if (!client) return
    loadingPlan.value = true
    const {data, error} = await client.from(dBName.value).select().eq('id', id)
    loadingPlan.value = false
    if (data !== null && error == null && data.length > 0) {
      selectedPlan.value = clonedeep(data[0])
      nutrientsStore.loadFromPlan(selectedPlan.value.meals)
    } else {
      show({tone: 'error', message: t('planNotFound')})
    }
  }

  const closePlan = () => plansStore.$reset()

  return {
    shareOpen,
    sharePlan,
    sharePlanLoading,
    savedPlanId,
    planLink,
    getPlan,
    loadingPlan,
    selectedPlan,
    closePlan,
  }
}

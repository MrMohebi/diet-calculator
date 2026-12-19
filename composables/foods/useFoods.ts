import {useFoodsStore} from "~/composables/foods/foods.store";
import type {IFoodBase} from "~/composables/foods/foods.interface";

let pending: Promise<void> | null = null

// Folds Arabic/Persian letter variants and case so either spelling matches.
export const normalizeSearch = (value: string) => value
    .toLowerCase()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u200c\u064b-\u065f]/g, '')
    .replace(/[,()،]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

export const useFoods = () => {
    const config = useRuntimeConfig()
    const {locale} = useI18n()
    const {foods} = storeToRefs(useFoodsStore())
    const loaded = useState('foodsLoaded', () => false)

    const getFoods = () => {
        if (loaded.value) return Promise.resolve()
        if (!pending) {
            pending = $fetch<string | IFoodBase[]>(config.public.FOODS_LIST_URL)
                .then(res => {
                    foods.value = (typeof res === 'string' ? JSON.parse(res) : res) as IFoodBase[]
                    loaded.value = true
                })
                .catch(e => {
                    // Keep the built-in list when the remote list is unreachable.
                    console.warn('Using the built-in food list', e)
                })
                .finally(() => {
                    pending = null
                })
        }
        return pending
    }

    // Real foods only; "custom" (-1) is offered separately by the picker.
    const pickableFoods = computed(() => foods.value.filter(f => f.fdc_id > 0))

    const foodName = (fdcId: number) => {
        const food = foods.value.find(f => f.fdc_id == fdcId)
        if (!food) return ''
        return locale.value === 'fa' ? food.name_fa : food.name_en
    }

    const searchFoods = (query: string) => {
        const q = normalizeSearch(query)
        if (!q) return pickableFoods.value
        const terms = q.split(' ')
        return pickableFoods.value.filter(food => {
            const haystack = normalizeSearch(`${food.name_en} ${food.name_fa}`)
            return terms.every(term => haystack.includes(term))
        })
    }

    return {
        getFoods,
        foods,
        pickableFoods,
        foodName,
        searchFoods,
    }
}

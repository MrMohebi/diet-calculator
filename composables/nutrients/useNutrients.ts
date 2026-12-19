import {type IFcdRes} from "~/inteface/fdcRes";
import {newFood, useNutrientsStore, GRAM_PORTION} from "~/composables/nutrients/nutrients.store";
import type {
    IFood,
    IMeal,
    IMeasureUnit,
    INutrientsIn100g,
    IPortion,
} from "~/composables/nutrients/nutrients.interface";
import {EMPTY_NUTRIENTS, NUTRIENTS, type NutrientKey} from "~/consts/nutrients";

export type FoodStatus = 'loading' | 'error'

export interface IMealShare {
    index: number
    label: string
    value: number
}

const foodKey = (iMeal: number, iFood: number) => `${iMeal}-${iFood}`

export const useNutrients = () => {
    const {t} = useI18n()
    const {meals} = storeToRefs(useNutrientsStore())
    const foodStatus = useState<Record<string, FoodStatus>>('foodStatus', () => ({}))

    // ---------------------------------------------------------------
    // Structure
    // ---------------------------------------------------------------
    const onAddFood = (mealIndex: number) => {
        meals.value[mealIndex].foods.push(newFood())
    }

    const onRemoveFood = (mealIndex: number, foodIndex: number) => {
        meals.value[mealIndex].foods.splice(foodIndex, 1)
        foodStatus.value = {}
    }

    const onAddMeal = () => {
        meals.value.push({
            mealName: `${t('meal')} ${meals.value.length + 1}`,
            foods: [newFood()],
        })
    }

    const onRemoveMeal = (index: number): IMeal | undefined => {
        if (meals.value.length <= 1) return undefined
        const [removed] = meals.value.splice(index, 1)
        foodStatus.value = {}
        return removed
    }

    const restoreMeal = (index: number, meal: IMeal) => {
        meals.value.splice(Math.min(index, meals.value.length), 0, meal)
    }

    // ---------------------------------------------------------------
    // FoodData Central
    // ---------------------------------------------------------------
    const fcdAdaptor = (fcdRes: IFcdRes): { nutrientsIn100g: INutrientsIn100g; portions: IPortion[] } => {
        const find = (n: string) => fcdRes.foodNutrients.find(i => i.nutrient.number == n)?.amount
        const nutrientsIn100g: INutrientsIn100g = {
            protein: find('203') ?? -1,
            energy: find('208') ?? find('957') ?? -1,
            carbohydrate: find('205') ?? -1,
            sugar: find('269.3') ?? -1,
            fiber: find('291') ?? -1,
        }
        const portions: IPortion[] = [{...GRAM_PORTION}]
        for (const portion of fcdRes.foodPortions ?? []) {
            let label = portion.modifier
            if (!!portion?.portionDescription) {
                label = portion.portionDescription
            }
            if (portion?.measureUnit?.id !== 9999) {
                label = portion.measureUnit.abbreviation
            }
            portions.push({
                id: portion.id,
                gramWeight: portion.gramWeight,
                amount: portion.amount,
                modifier: portion.modifier,
                label,
                measureUnit: portion.measureUnit.id !== 9999 ? portion.measureUnit : {} as IMeasureUnit
            })
        }
        return {nutrientsIn100g, portions}
    }

    const portionLabel = (portion: IPortion | undefined) => {
        if (!portion) return ''
        const label = t(portion.label, {}, {default: portion.label, fallbackWarn: false, missingWarn: false})
        if (portion.id > 0) {
            return `${label} (${portion.gramWeight} ${t('gramShort')})`
        }
        return label
    }

    const loadFoodData = async (iMeal: number, iFood: number) => {
        const food = meals.value[iMeal]?.foods[iFood]
        if (!food || food.fdc_id <= 0) return
        const key = foodKey(iMeal, iFood)
        const requestedId = food.fdc_id
        foodStatus.value = {...foodStatus.value, [key]: 'loading'}
        try {
            const res = await $fetch<IFcdRes>(`/api/food/${requestedId}`)
            // The user may have picked another food while this was loading.
            if (food.fdc_id !== requestedId) return
            const data = fcdAdaptor(res)
            food.nutrientsIn100g = data.nutrientsIn100g
            food.portions = data.portions
            food.selectedPortionId = 0
            food.amount = 100
            const {[key]: _, ...rest} = foodStatus.value
            foodStatus.value = rest
        } catch (e) {
            console.error(e)
            foodStatus.value = {...foodStatus.value, [key]: 'error'}
        }
    }

    const onChangeFood = async (iMeal: number, iFood: number, fdcId: number) => {
        const food = meals.value[iMeal].foods[iFood]
        food.fdc_id = fdcId
        food.nutrientsIn100g = EMPTY_NUTRIENTS()
        food.portions = [{...GRAM_PORTION}]
        food.selectedPortionId = 0
        food.amount = 100
        if (fdcId > 0) {
            await loadFoodData(iMeal, iFood)
        }
    }

    const onChangePortion = (iMeal: number, iFood: number) => {
        const food = meals.value[iMeal].foods[iFood]
        const selectedPortion = food.portions.find(i => i.id == food.selectedPortionId)
        if (selectedPortion) {
            food.amount = selectedPortion.id === 0 ? 100 : (selectedPortion.amount || 1)
        }
    }

    const statusOf = (iMeal: number, iFood: number): FoodStatus | undefined => foodStatus.value[foodKey(iMeal, iFood)]

    // ---------------------------------------------------------------
    // Arithmetic. -1 means "unknown" and never counts toward a sum.
    // ---------------------------------------------------------------
    const howMuchAsGram = (food: IFood) => {
        const selectedPortion = food.portions.find(i => i.id == food.selectedPortionId)
        if (!selectedPortion || !food.amount || food.amount < 0) {
            return -1
        }
        return selectedPortion.gramWeight * food.amount
    }

    const calcNutrient = (amountGram: number, nutrientIn100g: number | null | undefined) => {
        if (amountGram < 0 || nutrientIn100g === null || nutrientIn100g === undefined || nutrientIn100g < 0) {
            return -1
        }
        return Math.round((amountGram * nutrientIn100g) / 100)
    }

    const calculateFoodNutrients = (food: IFood): INutrientsIn100g => {
        // Custom foods are entered as totals for the portion eaten.
        if (food.fdc_id === -1) {
            const n = food.nutrientsIn100g
            return {
                energy: n.energy >= 0 ? Math.round(n.energy) : -1,
                protein: n.protein >= 0 ? Math.round(n.protein) : -1,
                carbohydrate: n.carbohydrate >= 0 ? Math.round(n.carbohydrate) : -1,
                sugar: n.sugar >= 0 ? Math.round(n.sugar) : -1,
                fiber: n.fiber >= 0 ? Math.round(n.fiber) : -1,
            }
        }
        const asGram = howMuchAsGram(food)
        return {
            energy: calcNutrient(asGram, food.nutrientsIn100g.energy),
            protein: calcNutrient(asGram, food.nutrientsIn100g.protein),
            carbohydrate: calcNutrient(asGram, food.nutrientsIn100g.carbohydrate),
            sugar: calcNutrient(asGram, food.nutrientsIn100g.sugar),
            fiber: calcNutrient(asGram, food.nutrientsIn100g.fiber),
        }
    }

    const sumNutrients = (items: INutrientsIn100g[]): INutrientsIn100g => {
        const result = EMPTY_NUTRIENTS()
        for (const item of items) {
            for (const {key} of NUTRIENTS) {
                if (item[key] >= 0) {
                    result[key] = Math.max(result[key], 0) + item[key]
                }
            }
        }
        return result
    }

    const calculateMealNutrients = (mealFoods: IFood[]): INutrientsIn100g =>
        sumNutrients(mealFoods.map(calculateFoodNutrients))

    const mealTotals = computed(() => meals.value.map(meal => calculateMealNutrients(meal.foods)))

    const totalNutrients = computed((): INutrientsIn100g => sumNutrients(mealTotals.value))

    const mealShares = (key: NutrientKey): IMealShare[] =>
        meals.value
            .map((meal, index) => ({index, label: meal.mealName, value: Math.max(mealTotals.value[index][key], 0)}))

    const hasAnyFood = computed(() => meals.value.some(meal => meal.foods.some(food => food.fdc_id !== 0)))

    return {
        meals,
        totalNutrients,
        mealTotals,
        mealShares,
        hasAnyFood,
        calculateFoodNutrients,
        calculateMealNutrients,
        onChangeFood,
        onAddFood,
        onRemoveFood,
        onAddMeal,
        onRemoveMeal,
        restoreMeal,
        onChangePortion,
        loadFoodData,
        statusOf,
        portionLabel,
    }
}

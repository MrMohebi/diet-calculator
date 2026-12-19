import type {INutrientsIn100g} from "~/composables/nutrients/nutrients.interface";

export type NutrientKey = keyof INutrientsIn100g

export interface INutrientMeta {
    key: NutrientKey
    unit: 'kcal' | 'g'
}

// Order matters: it is the column order everywhere in the app.
export const NUTRIENTS: INutrientMeta[] = [
    {key: 'energy', unit: 'kcal'},
    {key: 'protein', unit: 'g'},
    {key: 'carbohydrate', unit: 'g'},
    {key: 'sugar', unit: 'g'},
    {key: 'fiber', unit: 'g'},
]

export const MACROS: INutrientMeta[] = NUTRIENTS.filter(n => n.key !== 'energy')

export const EMPTY_NUTRIENTS = (): INutrientsIn100g => ({
    energy: -1,
    protein: -1,
    carbohydrate: -1,
    sugar: -1,
    fiber: -1,
})

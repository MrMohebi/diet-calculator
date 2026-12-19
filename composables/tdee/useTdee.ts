import type {ITdee} from "~/composables/tdee/tdee.interface";
import {useTdeeStore} from "~/composables/tdee/tdee.store";

// Revised Harris–Benedict, the same formula as server/api/tdee.ts.
export const calculateTdee = (gender: 'male' | 'female', age: number, height: number, weight: number): ITdee => {
    const bmr = gender == 'male'
        ? 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
        : 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age)

    return {
        bmr: Math.round(bmr),
        sedentary: Math.round(bmr * 1.2),
        lightlyActive: Math.round(bmr * 1.375),
        moderatelyActive: Math.round(bmr * 1.55),
        veryActive: Math.round(bmr * 1.725),
        superActive: Math.round(bmr * 1.9),
    }
}

export const PROTEIN_FACTOR: [number, number] = [1.2, 2.2]

export const useTdee = () => {
    const store = useTdeeStore()
    const {gender, height, weight, age, gymKC} = storeToRefs(store)

    const isComplete = computed(() =>
        !!gender.value &&
        !!age.value && age.value > 0 &&
        !!height.value && height.value > 0 &&
        !!weight.value && weight.value > 0
    )

    const tdee = computed((): ITdee | null => {
        if (!isComplete.value) return null
        return calculateTdee(gender.value!, age.value!, height.value!, weight.value!)
    })

    // Daily calories = BMR + the user's average workout calories.
    const requiredCalories = computed((): number | null => {
        if (!tdee.value) return null
        return tdee.value.bmr + (gymKC.value ?? 0)
    })

    const requiredProtein = computed((): [number, number] | null => {
        if (!weight.value || weight.value <= 0) return null
        return [Math.round(weight.value * PROTEIN_FACTOR[0]), Math.round(weight.value * PROTEIN_FACTOR[1])]
    })

    const resetTdee = () => store.$reset()

    return {
        resetTdee,
        requiredCalories,
        requiredProtein,
        isComplete,
        gender,
        height,
        weight,
        age,
        gymKC,
        tdee,
    }
}

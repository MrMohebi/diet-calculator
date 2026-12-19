import { defineStore } from "pinia";
import type {IFood, IMeal} from "~/composables/nutrients/nutrients.interface";
import {MEALS_LS} from "~/consts/keys";
import clonedeep from 'lodash.clonedeep'
import {EMPTY_NUTRIENTS} from "~/consts/nutrients";

export interface INutrientsStore {
    meals:IMeal[]
}

export const GRAM_PORTION = {
    id: 0,
    gramWeight: 1,
    amount: 100,
    modifier: 'gram',
    label: 'gram',
}

export const newFood = (): IFood => ({
    fdc_id: 0,
    amount: 100,
    customName: "",
    nutrientsIn100g: EMPTY_NUTRIENTS(),
    portions: [{...GRAM_PORTION}],
    selectedPortionId: 0,
})

export const useNutrientsStore = defineStore("nutrients", {
    state: ():INutrientsStore=> ({
        meals:[
            {
                mealName: useI18n().t('firstMeal'),
                foods:[newFood()]
            }
        ],
    }),
    getters: {},
    actions: {
        loadFromLS(){
            if(typeof localStorage == "undefined"){
                return
            }
            const savedData = localStorage.getItem(MEALS_LS)
            if(!savedData || savedData.length <= 0){
                return
            }
            try {
                const savedDataParsed:INutrientsStore = JSON.parse(savedData)
                if(!(savedDataParsed?.meals?.length > 0)){
                    return
                }
                this.meals = clonedeep(savedDataParsed.meals)
            } catch (e) {
                console.warn('Ignoring unreadable saved meals', e)
            }
        },
        loadFromPlan(meals:IMeal[]){
            this.meals = clonedeep(meals)
        }
    },
});

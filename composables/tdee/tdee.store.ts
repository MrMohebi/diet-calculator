import { defineStore } from "pinia";
import {IGender} from "~/composables/tdee/tdee.interface";
import {TDEE_LS} from "~/consts/keys";

export interface ITdeeStore {
    gender:keyof typeof IGender | undefined,
    height:number | undefined,
    weight:number | undefined,
    age:number | undefined,
    gymKC:number | undefined,
}

export const useTdeeStore = defineStore("tdee", {
    state: ():ITdeeStore=> ({
        gender:undefined,
        height:undefined,
        weight:undefined,
        age:undefined,
        gymKC:undefined
    }),
    getters: {},
    actions: {
        loadFromLS(){
            if(typeof localStorage == "undefined"){
                return
            }
            const savedData = localStorage.getItem(TDEE_LS)
            if(!savedData || savedData.length <= 0){
                return
            }
            try {
                const saved = JSON.parse(savedData) as Partial<ITdeeStore>
                this.gender = saved.gender ?? undefined
                this.height = saved.height ?? undefined
                this.weight = saved.weight ?? undefined
                this.age = saved.age ?? undefined
                this.gymKC = saved.gymKC ?? undefined
            } catch (e) {
                console.warn('Ignoring unreadable saved body data', e)
            }
        }
    },
});

import { createStore } from "@/lib/createStore";
import { MealFiltersSchema } from "../_types/mealFiltersSchema";
import { mealDefaultValues } from "../_types/mealSchema";

type State = {
    selectedMealId: number | null;
    mealDialogOpen: boolean;
    mealFilters: MealFiltersSchema;
}

type Actions = {
    updateSelectedMealId: (id: State["selectedMealId"]) => void;
    updateMealDialogOpen: (is: State["mealDialogOpen"]) => void;
    updateMealFilters: (filters: State["mealFilters"]) => void;
};

type Store = State & Actions;

const useMealStore = createStore<Store>(
    (set) => ({
        selectedMealId: null,
        updateSelectedMealId: (id) => set((state) => {
            state.selectedMealId = id;
        }),
        mealDialogOpen: false,
        updateMealDialogOpen: (is) => set((state) => {
            state.mealDialogOpen = is;
        }),
        mealFilters: mealDefaultValues,
        updateMealFilters: (filters) => set((state) => {
            state.mealFilters = filters;
        })
    }), {
    name: "meals-store"
}
);

export { useMealStore };
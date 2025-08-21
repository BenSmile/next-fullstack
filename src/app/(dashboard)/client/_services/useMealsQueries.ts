import { useQuery } from "@tanstack/react-query"
import { getMeal, getMeals } from "./mealQueries"
import { useMealStore } from "../_libs/useMealStore"

const useMeals = () => {

    const { mealFilters } = useMealStore();

    return useQuery({
        queryKey: ["meals", mealFilters],
        queryFn: () => getMeals(mealFilters)
    })
}

const useMeal = () => {

    const { selectedMealId } = useMealStore();

    return useQuery({
        queryKey: ["meals", selectedMealId],
        queryFn: () => getMeal(selectedMealId!),
        enabled: !!selectedMealId
    })
}

export { useMeal, useMeals };
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { MealSchema } from "../_types/mealSchema";
import { createMeal, deleteMeal, updateMeal } from "./mealMutations";
import { toast } from "sonner";

const useCreateMeal = () => {
    const queClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: MealSchema) => {
            await createMeal(data);
        },
        onSuccess: () => {
            toast.success("Meal created successfully.");
            queClient.invalidateQueries({ queryKey: ["meals"] });
        }
    })
}

const useUpdateMeal = () => {
    const queClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: MealSchema) => {
            await updateMeal(data)
        },
        onSuccess: () => {
            toast.success("Meal updated successfully.");
            queClient.invalidateQueries({ queryKey: ["meals"] });
        }
    })
}

const useDeleteMeal = () => {
    const queClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: number) => {
            await deleteMeal(id)
        },
        onSuccess: () => {
            toast.success("Meal delete successfully.");
            queClient.invalidateQueries({ queryKey: ["meals"] });
        }
    })
}

export { useDeleteMeal, useUpdateMeal, useCreateMeal };
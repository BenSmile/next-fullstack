import { useQuery } from "@tanstack/react-query"
import { getCategories, getCategory } from "./categoryQuery"
import { useCategoriesStore } from "../_libs/useCategoryStore"

import { useShallow } from "zustand/shallow";

const useCategories = () => {
    return useQuery({
        queryKey: ["categories"],
        queryFn: getCategories
    })
}

const useCategory = () => {
    const { selectedCategoryId } = useCategoriesStore(
        useShallow(state => ({
            selectedCategoryId: state.selectedCategoryId
        }))
    );

    return useQuery({
        queryKey: ["categories", { selectedCategoryId }],
        queryFn: () => getCategory(selectedCategoryId!),
        enabled: !!selectedCategoryId,
    });
}

export { useCategories, useCategory };
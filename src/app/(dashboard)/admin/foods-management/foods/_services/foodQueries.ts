"use server";

import db from "@/lib/db";
import { foodFilterSchema, FoodFilterSchema } from "../_types/foodFilerSchema";
import { PaginatedResult } from "@/lib/types/paginatedResult";
import { Prisma } from "$/generated/prisma";
import { FoodSchema } from "../_types/foodSchema";
import { toStringSafe } from "@/lib/utils";

type FoodWithServingUnits = Prisma.FoodGetPayload<{
    include: {
        foodServiceUnit: true
    }
}>;

const getFoods = async (filters: FoodFilterSchema): Promise<PaginatedResult<FoodWithServingUnits>> => {

    const validatedFilters = foodFilterSchema.parse(filters);

    const {
        searchTerm,
        caloriesRange,
        proteinsRange,
        categoryId,
        sortBy = "name",
        sortOrder = "desc",
        page,
        pageSize,
    } = validatedFilters;


    const where: Prisma.FoodWhereInput = {};

    if (searchTerm) {
        where.name = {
            contains: searchTerm,
        }
    }

    const [minCaloriesStr, maxCaloriesStr] = caloriesRange;
    const numericMinCalories = minCaloriesStr === "" ? undefined : Number(minCaloriesStr)
    const numericMaxCalories = maxCaloriesStr === "" ? undefined : Number(maxCaloriesStr)

    if (numericMinCalories !== undefined || maxCaloriesStr !== undefined) {
        where.calories = {};
        if (numericMinCalories !== undefined)
            where.calories.gte = numericMinCalories
        if (numericMaxCalories !== undefined)
            where.calories.lte = numericMaxCalories
    }


    const [minProteinsStr, maxProteinsStr] = proteinsRange;
    const numericMinProteins = minProteinsStr === "" ? undefined : Number(minProteinsStr)
    const numericMaxProteins = maxProteinsStr === "" ? undefined : Number(maxProteinsStr)

    if (numericMinProteins !== undefined || maxProteinsStr !== undefined) {
        where.protein = {};
        if (numericMinProteins !== undefined)
            where.protein.gte = numericMinProteins
        if (numericMaxProteins !== undefined)
            where.protein.lte = numericMaxProteins
    }


    const numericCategoryId = categoryId ? Number(categoryId) : undefined;

    if (numericCategoryId != undefined && numericCategoryId !== 0) {
        where.category = {
            id: numericCategoryId
        }
    }

    const skip = (page - 1) * pageSize;

    const [total, data] = await Promise.all([
        db.food.count({ where }),
        db.food.findMany({
            where,
            orderBy: { [sortBy]: sortOrder },
            skip,
            take: pageSize,
            include: {
                foodServiceUnit: true
            }
        })
    ])

    return {
        data,
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
    }
}



const getFood = async (id: number): Promise<FoodSchema | null> => {
    const res = await db.food.findFirst({
        where: { id },
        include: {
            foodServiceUnit: true
        }
    });

    if (!res) return null;

    return {
        id,
        action: "update",
        name: res.name,
        calories: toStringSafe(res.calories),
        carbohydrates: toStringSafe(res.carbohydrates),
        fat: toStringSafe(res.fat),
        protein: toStringSafe(res.protein),
        fiber: toStringSafe(res.fiber),
        sugar: toStringSafe(res.sugar),
        categoryId: toStringSafe(res.categoryId),
        foodServingUnits: res.foodServiceUnit.map(item => ({
            foodServingUnitId: toStringSafe(item.id),
            grams: toStringSafe(item.grams),
        }))
    };
};

export { getFoods, getFood };
import { patterns } from "@/lib/constant";
import { regexSchema } from "@/lib/zodSchema";
import z from "zod";


const foodFilterSchema = z.object({
    searchTerm: z.string(),
    caloriesRange: z.tuple([
        regexSchema(patterns.zeroTo9999),
        regexSchema(patterns.zeroTo9999),
    ]),
    proteinsRange: z.tuple([
        regexSchema(patterns.zeroTo9999),
        regexSchema(patterns.zeroTo9999),
    ]),
    categoryId: z.string(),
    sortBy: z.enum(["name", "calories", "protein", "carbohydrates", "fat"])
        .optional(),
    sortOrder: z.enum(["asc", "desc"]).optional(),
    page: z.number(),
    pageSize: z.number().max(100)
});

type FoodFilterSchema = z.infer<typeof foodFilterSchema>;

const foodFilterDefaultValues: FoodFilterSchema = {
    searchTerm: "",
    caloriesRange: ["0", "9999"],
    proteinsRange: ["0", "9999"],
    categoryId: "",
    sortBy: "name",
    sortOrder: "desc",
    page: 0,
    pageSize: 12
}

export { foodFilterSchema, type FoodFilterSchema, foodFilterDefaultValues };
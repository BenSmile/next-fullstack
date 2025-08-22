"use client";

import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { mealFiltersDefaultValues, mealFiltersSchema, MealFiltersSchema } from "../_types/mealFiltersSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMealStore } from "../_libs/useMealStore";
import { ControlledDatePicker } from "@/components/ui/controlled-date-picker";
import { Button } from "@/components/ui/button";


const MealFilters = () => {
  const form = useForm<MealFiltersSchema>({
    defaultValues: mealFiltersDefaultValues,
    resolver: zodResolver(mealFiltersSchema),
  });

  const { updateMealFilters } = useMealStore();

  const onSubmit: SubmitHandler<MealFiltersSchema> = (data) => {
    updateMealFilters(data);
  };

  return (
    <FormProvider {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="mb-4 flex items-center gap-3"
      >
        <ControlledDatePicker<MealFiltersSchema>
          name="dateTime"
          label="Filter by date"
        />
        <Button type="submit" size="sm">
          Apply
        </Button>
      </form>
    </FormProvider>
  );
};

export { MealFilters };

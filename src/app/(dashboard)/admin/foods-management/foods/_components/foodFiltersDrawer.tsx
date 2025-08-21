"use client";

import React, { useEffect, useMemo } from 'react'
import { FormProvider, SubmitHandler, useForm, useWatch } from 'react-hook-form'
import { foodFilterDefaultValues, foodFilterSchema, FoodFilterSchema } from '../_types/foodFilerSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useFoodStore } from '../_libs/usefoodStore'
import equal from "fast-deep-equal";
import { useDebounce } from '@/lib/useDebounce'
import { useCategories } from '../../categories/_services/useCategoryQueries'
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer'
import ControlledInput from '@/components/ui/controlled-input'
import { Button } from '@/components/ui/button'
import { FilterIcon } from 'lucide-react'
import ControlledSelect from '@/components/ui/controlled-select'
import { ControlledSlider } from '@/components/ui/controlled-slider'

const FoodFiltersDrawer = () => {

    const form = useForm<FoodFilterSchema>({
        defaultValues: foodFilterDefaultValues,
        resolver: zodResolver(foodFilterSchema),
    })

    const {
        updateFoodFilters,
        foodFiltersDrawerOpen,
        updateFoodFiltersDrawerOpen,
        updateFoodFiltersSearchTerm,
        foodFilters
    } = useFoodStore();

    const areFieldsModified = useMemo(
        () => !equal(foodFilters, foodFilterDefaultValues),
        [foodFilters]
    );

    const searchTerm = useWatch({
        control: form.control, name: "searchTerm"
    });

    const debouncedSearchTerm = useDebounce(searchTerm, 400);

    useEffect(() => {
        updateFoodFiltersSearchTerm(debouncedSearchTerm);
    }, [debouncedSearchTerm, updateFoodFiltersSearchTerm]);

    const categoryQuery = useCategories();

    useEffect(() => {
        if (!foodFiltersDrawerOpen) {
            form.reset(foodFilters);
        }
    }, [foodFilters, foodFiltersDrawerOpen, form]);



    const onSubmit: SubmitHandler<FoodFilterSchema> = (data) => {
        updateFoodFilters(data);
        updateFoodFiltersDrawerOpen(false);
    }

    return (
        <Drawer
            open={foodFiltersDrawerOpen}
            onOpenChange={updateFoodFiltersDrawerOpen}
            direction='right'
            handleOnly
        >
            <FormProvider {...form}>
                <div className="flex gap-2 items-center">
                    <ControlledInput<FoodFilterSchema>
                        containerClassName="max-w-48"
                        name="searchTerm"
                        placeholder='Quick Search'
                    />

                    <DrawerTrigger asChild>
                        <Button variant={"outline"} badge={areFieldsModified}>
                            <FilterIcon />
                            Filters
                        </Button>
                    </DrawerTrigger>
                </div>

                <form >
                    <DrawerContent>
                        <DrawerHeader className='text-left'>
                            <DrawerTitle>Filters</DrawerTitle>
                            <DrawerDescription>Customize your food search criteria</DrawerDescription>
                        </DrawerHeader>

                        <div className="space-y-2 p-4">
                            <div className="flex flex-wrap gap-2">
                                <ControlledSelect<FoodFilterSchema>
                                    name="categoryId"
                                    label='Category'
                                    clearable
                                    options={categoryQuery.data?.map(item => ({
                                        value: item.id,
                                        label: item.name
                                    }))}
                                />
                                <ControlledSelect<FoodFilterSchema>
                                    name="sortBy"
                                    label='Sort By'
                                    clearable
                                    options={[
                                        { label: "Name", value: "name" },
                                        { label: "Calories", value: "calories" },
                                        { label: "Carbohydrates", value: "carbohydrates" },
                                        { label: "Fat", value: "fat" },
                                        { label: "Sugar", value: "sugar" },
                                        { label: "Protein", value: "protein" },
                                        { label: "Fiber", value: "fiber" },
                                    ]}
                                />
                                <ControlledSelect<FoodFilterSchema>
                                    name="sortOrder"
                                    label='Sort Order'
                                    clearable
                                    options={[
                                        { label: "Ascending", value: "asc" },
                                        { label: "Descending", value: "desc" },
                                    ]}
                                />
                            </div>
                            <div className="flex flex-wrap gap-2">
                                <ControlledSlider<FoodFilterSchema>
                                    name="caloriesRange"
                                    label='Calories'
                                    min={0}
                                    max={9999}
                                />
                                <ControlledSlider<FoodFilterSchema>
                                    name="proteinsRange"
                                    label='Protein'
                                    min={0}
                                    max={9999}
                                />
                            </div>
                        </div>

                        <DrawerFooter className='pt-2'>
                            <DrawerClose asChild>
                                <Button variant={'outline'}>Cancel</Button>
                            </DrawerClose>
                            <Button type="button"
                                variant={'outline'}
                                onClick={() => form.reset(foodFilterDefaultValues)}>Reset
                            </Button>
                            <Button type="submit" onClick={form.handleSubmit(onSubmit)} >
                                Apply Filters
                            </Button>

                        </DrawerFooter>
                    </DrawerContent>

                </form>
            </FormProvider>
        </Drawer>
    )
}

export default FoodFiltersDrawer
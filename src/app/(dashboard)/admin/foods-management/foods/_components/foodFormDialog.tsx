"use client";

import React, { useEffect } from 'react'
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { foodDefaultValues, foodSchema, FoodSchema } from '../_types/foodSchema';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFood } from '../_services/useFoodQueries';
import { useCategories } from '../../categories/_services/useCategoryQueries';
import { useCreateFood, useUpdateFood } from '../_services/useFoodMutation';
import { useFoodStore } from '../_libs/usefoodStore';
import { useCategoriesStore } from '../../categories/_libs/useCategoryStore';
import { useServingUnitsStore } from '../../serving-units/_libs/useServingUnitsStore';
import { DialogTitle, Dialog, DialogContent, DialogHeader, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import ControlledInput from '@/components/ui/controlled-input';
import ControlledSelect from '@/components/ui/controlled-select';
import { CategoryFormDialog } from '../../categories/_components/category-form-dialog';
import SpecifyFoodServingUnits from './specifyFoodServingUnit';

const FoodFormDialog = () => {

    const form = useForm<FoodSchema>({
        defaultValues: foodDefaultValues,
        resolver: zodResolver(foodSchema)
    })

    const foodQuey = useFood();
    const categoriesQuery = useCategories();


    const createFoodMutation = useCreateFood();
    const updateFoodMutation = useUpdateFood();

    const isPending = createFoodMutation.isPending || updateFoodMutation.isPending;

    const {
        selectedFoodId,
        updateSelectedFoodId,
        updateFoodDialogOpen,
        foodDialogOpen,
    } = useFoodStore();


    const { categoryDialogOpen } = useCategoriesStore();
    const { servingUnitDialogOpen } = useServingUnitsStore();

    useEffect(() => {
        if (!!selectedFoodId && foodQuey.data) {
            form.reset(foodQuey.data);
        }
    }, [foodQuey.data, selectedFoodId, form]);

    const handleDialogOpenChange = (open: boolean) => {
        updateFoodDialogOpen(open);
        if (!open) {
            updateSelectedFoodId(null);
            form.reset(foodDefaultValues);
        }
    }

    const handleSuccess = () => {
        handleDialogOpenChange(false);
    }

    const disabledSubmit = servingUnitDialogOpen || categoryDialogOpen;

    const onSubmit: SubmitHandler<FoodSchema> = (data) => {
        if (data.action === "create") {
            createFoodMutation.mutate(data, {
                onSuccess: handleSuccess,
            })
        } else {
            updateFoodMutation.mutate(data, {
                onSuccess: handleSuccess,
            })
        }
    }

    return (
        <Dialog open={foodDialogOpen} onOpenChange={handleDialogOpenChange}>
            <DialogTitle>
                <Button onClick={() => handleDialogOpenChange(true)}>
                    <Plus className='mr-2' />
                    New Food
                </Button>
            </DialogTitle>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {selectedFoodId ? "Edit Food" : "Create a new food"}
                    </DialogTitle>
                </DialogHeader>
                <form
                    onSubmit={disabledSubmit ? undefined : form.handleSubmit(onSubmit)}
                    className='space-y-6'>

                    <FormProvider {...form}>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-1">
                                <ControlledInput<FoodSchema>
                                    name="name"
                                    label='Name'
                                    placeholder='Enter food name'
                                />
                            </div>
                            <div className="col-span-1 flex items-end">
                                <ControlledSelect<FoodSchema>
                                    name="categoryId"
                                    label='Category'
                                    placeholder='Category'
                                    options={categoriesQuery.data?.map((item) => ({
                                        label: item.name,
                                        value: item.id
                                    }))}
                                />
                                <CategoryFormDialog smallTrigger={true} />
                            </div>
                            <div className="col-span-1">
                                <ControlledInput<FoodSchema>
                                    name="calories"
                                    label='Carolies'
                                    type='number'
                                    placeholder='kcal'
                                />
                            </div>
                            <div className="col-span-1">
                                <ControlledInput<FoodSchema>
                                    name="protein"
                                    label='Protein'
                                    type='number'
                                    placeholder='grams'
                                />
                            </div>
                            <div className="col-span-1">
                                <ControlledInput<FoodSchema>
                                    name="carbohydrates"
                                    label='Carbohydrates'
                                    type='number'
                                    placeholder='grams'
                                />
                            </div>
                            <div className="col-span-1">
                                <ControlledInput<FoodSchema>
                                    name="fat"
                                    label='Fat'
                                    type='number'
                                    placeholder='grams'
                                />
                            </div>
                            <div className="col-span-1">
                                <ControlledInput<FoodSchema>
                                    name="fiber"
                                    label='Fiber'
                                    type='number'
                                    placeholder='grams'
                                />
                            </div>
                            <div className="col-span-1">
                                <ControlledInput<FoodSchema>
                                    name="sugar"
                                    label='Sugar'
                                    type='number'
                                    placeholder='grams'
                                />
                            </div>
                            <div className="col-span-2">
                                <SpecifyFoodServingUnits />
                            </div>
                        </div>
                    </FormProvider>
                    <DialogFooter>
                        <Button type='submit' isLoading={isPending}>{!!selectedFoodId ? "Edit" : "Create"}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default FoodFormDialog;
"use client";

import React, { useEffect } from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { categoryDefaultValues, categorySchema, CategorySchema } from '../types/categorySchema';
import { zodResolver } from "@hookform/resolvers/zod";
import { useCategoriesStore } from '../_libs/useCategoryStore';
import { useShallow } from 'zustand/shallow';
import { useCategory } from '../_services/useCategoryQueries';
import { useCreateCategory, useUpdateCategory } from '../_services/useCategoryMutation';
import { Dialog, DialogFooter, DialogHeader, DialogTrigger, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import ControlledInput from '@/components/ui/controlled-input';

type CategoryFormDialogProps = {
    smallTrigger?: boolean;
};

const CategoryFormDialog = ({ smallTrigger }: CategoryFormDialogProps) => {

    const form = useForm<CategorySchema>({
        defaultValues: categoryDefaultValues,
        resolver: zodResolver(categorySchema),
    });

    const {
        categoryDialogOpen,
        selectedCategoryId,
        updateCategoryDialogOpen,
        updateSelectedCategoryId
    } = useCategoriesStore(useShallow((state) => ({
        categoryDialogOpen: state.categoryDialogOpen,
        selectedCategoryId: state.selectedCategoryId,
        updateCategoryDialogOpen: state.updateCategoryDialogOpen,
        updateSelectedCategoryId: state.updateSelectedCategoryId,
    })));

    const categoryQuery = useCategory();
    const createcategoryMutation = useCreateCategory();
    const updateCategoryMutation = useUpdateCategory();

    const isPending = createcategoryMutation.isPending || updateCategoryMutation.isPending;

    useEffect(() => {
        if (selectedCategoryId && categoryQuery.data) {
            form.reset(categoryQuery.data)
        }
    }, [categoryQuery.data, form, selectedCategoryId])

    const handleDialogOpenChange = (open: boolean) => {
        updateCategoryDialogOpen(open);
        if (!open) {
            updateSelectedCategoryId(null);
            form.reset(categoryDefaultValues);
        }
    }

    const handleSuccess = () => {
        handleDialogOpenChange(false);
    }

    const onSubmit: SubmitHandler<CategorySchema> = (data) => {
        if (data.action === "create") {
            createcategoryMutation.mutate(data, {
                onSuccess: handleSuccess
            });
        } else {
            updateCategoryMutation.mutate(data, {
                onSuccess: handleSuccess
            });
        }
    }

    return (
        <Dialog open={categoryDialogOpen} onOpenChange={handleDialogOpenChange}>

            <DialogTrigger asChild>
                {smallTrigger ? (
                    <Button size="icon" variant="ghost" type="button">
                        <Plus />
                    </Button>
                ) : (
                    <Button type="button">
                        <Plus />
                        New Category
                    </Button>
                )}
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle className='text-2xl'>
                        {selectedCategoryId ? "Edit Category" : "Create a New Category"}
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
                    <FormProvider {...form}>
                        <ControlledInput<CategorySchema>
                            name='name'
                            placeholder='Enter category name'
                            label="Name"
                        />
                    </FormProvider>

                    <DialogFooter>
                        <Button type="submit" isLoading={isPending}>
                            {!!selectedCategoryId ? "Edit Category" : "Create Category"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export { CategoryFormDialog };
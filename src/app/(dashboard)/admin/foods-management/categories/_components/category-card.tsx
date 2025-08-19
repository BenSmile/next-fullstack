"use client";

import React from 'react'
import { useCategories } from '../_services/useCategoryQueries'
import { useDeleteCategory } from '../_services/useCategoryMutation';
import { Button } from '@/components/ui/button';
import { Edit, Trash } from 'lucide-react';
import { alert } from '@/lib/useGlobalStore';
import { useCategoriesStore } from '../_libs/useCategoryStore';
import CategoryCardSkeleton from './category-card-skeleton';
import NoItemsFound from '@/components/no-items-found';

const CategoryCard = () => {

    const { updateSelectedCategoryId, updateCategoryDialogOpen } = useCategoriesStore();

    const categoriesQuery = useCategories();
    const deleteCategoryMutation = useDeleteCategory()

    if (categoriesQuery.data?.length === 0) {
        return <NoItemsFound onClick={() => {
            updateCategoryDialogOpen(true)
        }} />
    }

    return (
        <div className='grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-2'>
            {
                categoriesQuery.isLoading ? (<CategoryCardSkeleton />) : categoriesQuery.data?.map((item) => (
                    <div key={item.id}
                        className="bg-accent flex flex-col justify-between gap-3 rounded-lg p-6 shadow-md" >
                        <p className='truncate'>{item.name}</p>
                        <div className="flex gap-1">
                            <Button className='size-6' variant={"ghost"} size={"icon"}
                                onClick={() => {
                                    updateSelectedCategoryId(item.id);
                                    updateCategoryDialogOpen(true);
                                }}>
                                <Edit />
                            </Button>
                            <Button className='size-6' variant={"ghost"} size={"icon"}
                                onClick={() => {
                                    alert({
                                        onConfirm: () => deleteCategoryMutation.mutate(item.id),
                                        title: "Delete Category",
                                        description: "Are you sure you want to delete this category?"
                                    })
                                }}>
                                <Trash />
                            </Button>
                        </div>
                    </div>
                ))
            }
        </div >
    )
}

export default CategoryCard;
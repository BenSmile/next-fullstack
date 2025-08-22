import React from 'react'
import { MealFilters } from './_components/meal-filters'
import MealFormDialog from './_components/mealFormDialog'
import { auth } from '@/lib/auth'
import MealCard from './_components/mealCards'



const Page = async () => {

    const session = await auth();

    if (!session) return null;

    return (
        <>
            <div className='flex justify-between'>
                <MealFilters />
                <MealFormDialog session={session!} />
            </div>
            <MealCard />
        </>

    )
}

export default Page
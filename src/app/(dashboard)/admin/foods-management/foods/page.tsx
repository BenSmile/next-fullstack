import React from 'react'
import FoodFormDialog from './_components/foodFormDialog'
import FoodFiltersDrawer from './_components/foodFiltersDrawer'
import { FoodCards } from './_components/foodCard'

const Page = () => {
    return (
        <div className="space-y-2">
            <div className="mb-6 flex items-center justify-between">
                <h1 className='text-3xl font-semibold'>Food List</h1>
                <FoodFormDialog />
            </div>
            <FoodFiltersDrawer />
            <FoodCards />
        </div>
    )
}

export default Page
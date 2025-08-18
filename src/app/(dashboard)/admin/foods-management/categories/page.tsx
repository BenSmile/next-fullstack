import React from 'react'
import CategoryCard from './_components/category-card'
import { CategoryFormDialog } from './_components/category-form-dialog'

const page = () => {
    return (
        <>
            <div className="mb-6 flex items-center justify-between">
                <h1 className='text-3xl font-semibold'>Categories List</h1>
                <CategoryFormDialog />
            </div>
            <CategoryCard />
        </>
    )
}

export default page
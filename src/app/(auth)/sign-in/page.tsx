import React from 'react'
import SignInForm from '../sign-in/_components/signInForm';
import { auth } from '@/lib/auth';
import { Role } from '$/generated/prisma';
import { redirect } from 'next/navigation';

const page = async () => {

    const session = await auth()
    if (session?.user.role === Role.ADMIN) redirect("/admin/foods-management/foods");

    if (session?.user.role === Role.USER) redirect("/client");

    return (
        <div className="flex min-h-screen items-center justify-center">
            <SignInForm />
        </div>

    )
}

export default page
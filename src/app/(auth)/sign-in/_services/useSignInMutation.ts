import { useMutation } from "@tanstack/react-query";

import { useRouter } from "next/navigation";
import { SignInSchema } from "../_types/signInSchema";
import { signIn } from "./signInMutations";
import { signOut } from "@/lib/auth";


const useSignIn = () => {

    return useMutation({
        mutationFn: async (data: SignInSchema) => {
            await signIn(data);
        },

    })
}

const useSignOut = () => {

    const router = useRouter();

    return useMutation({
        mutationFn: async () => {
            await signOut();
        },
        onSuccess: () => {
            router.push("/sign-in");
        }
    })
}


export { useSignOut, useSignIn };
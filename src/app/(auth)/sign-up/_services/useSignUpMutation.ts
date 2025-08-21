import { useMutation } from "@tanstack/react-query";
import { SignUpSchema } from "../_types/signUpSchema";
import { signUp } from "./signUpMutations";
import { useRouter } from "next/navigation";
import { toast } from "sonner";


const useSignUp = () => {

    const router = useRouter();

    return useMutation({
        mutationFn: async (data: SignUpSchema) => {
            await signUp(data);
        },
        onSuccess: () => {
            toast.success("Signed up successfullt");
            router.replace("/sign-in");
        }
    })
}


export { useSignUp };
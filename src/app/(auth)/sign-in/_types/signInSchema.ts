import { passwordSchema } from "@/lib/zodSchema";
import z from "zod";


const signInSchema = z
    .object({
        email: z.string().email(),
        password: passwordSchema,
    });


type SignInSchema = z.infer<typeof signInSchema>;

const signInDefaultValues: SignInSchema = {
    email: "",
    password: "",
};

export { signInSchema, signInDefaultValues, type SignInSchema }
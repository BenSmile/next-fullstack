"use client";

import { Session } from "next-auth";
import { FormProvider, SubmitHandler, useForm, useWatch } from "react-hook-form";
import { mealDefaultValues, mealSchema, MealSchema } from "../_types/mealSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMealStore } from "../_libs/useMealStore";
import { useMeal } from "../_services/useMealsQueries";
import { useCreateMeal, useDeleteMeal, useUpdateMeal } from "../_services/useMealsMutations";
import { useEffect } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { ControlledDatePicker } from "@/components/ui/controlled-date-picker";
import SpecifyMealFood from "./specifyMealFood";


type MealFormDialogProps = {
    smallTrigger?: boolean;
    session: Session
}

const MealFormDialog = ({ session, smallTrigger }: MealFormDialogProps) => {
    const form = useForm<MealSchema>({
        defaultValues: mealDefaultValues,
        resolver: zodResolver(mealSchema),
    })

    const userId = useWatch({ control: form.control, name: "userId" });

    const {
        selectedMealId,
        mealDialogOpen,
        updateMealDialogOpen,
        updateSelectedMealId,
    } = useMealStore();

    const mealQuery = useMeal();
    const createMealMutation = useCreateMeal();
    const updateMealMutation = useUpdateMeal();
    const deleteMealMutation = useDeleteMeal();

    useEffect(() => {
        if (!!selectedMealId && mealQuery.data) {
            form.reset(mealQuery.data);
        }
    }, [mealQuery.data, form, selectedMealId]);

    useEffect(() => {
        if (!userId && session?.user?.id) {
            form.setValue("userId", session.user.id)
        }
    }, [form, session?.user?.id, userId]);


    const handleDialogOpenChange = (open: boolean) => {
        updateMealDialogOpen(open);

        if (!open) {
            updateSelectedMealId(null);
            form.reset(mealDefaultValues);
        }
    }

    const handleSucces = () => {
        handleDialogOpenChange(false);
    }

    const onSubmit: SubmitHandler<MealSchema> = (data) => {
        if (data.action === "create") {
            createMealMutation.mutate(data, {
                onSuccess: handleSucces
            })
        } else {
            updateMealMutation.mutate(data, {
                onSuccess: handleSucces
            })
        }
    }

    const isPending = createMealMutation.isPending || updateMealMutation.isPending;

    return (
        <Dialog open={mealDialogOpen} onOpenChange={handleDialogOpenChange}>

            <DialogTrigger asChild>
                {smallTrigger ? (
                    <Button size="icon" variant="ghost" type="button">
                        <Plus />
                    </Button>
                ) : (
                    <Button size="icon" variant="ghost" type="button">
                        <Plus />
                        New Meal
                    </Button>
                )}
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {!!selectedMealId ? "Edit Meal" : "Create new meal"}
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormProvider {...form}>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <SpecifyMealFood />
                            </div>
                            <div className="col-span-2">
                                <ControlledDatePicker<MealSchema> name="dateTime" />
                            </div>
                        </div>
                    </FormProvider>
                    <DialogFooter>
                        <Button>
                            {!!selectedMealId ? "Edit" : "Create"} Meal
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>

        </Dialog>
    )
}

export default MealFormDialog;
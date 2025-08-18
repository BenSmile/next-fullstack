import { useGlobalStore } from '@/lib/useGlobalStore'
import React from 'react'
import {
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialog,
    AlertDialogFooter,
    AlertDialogHeader
} from './alert-dialog';
import { AlertDialogTitle } from '@radix-ui/react-alert-dialog';

const AlertDialogProvider = () => {

    const { alertConfig, alertOpen, updateAlertOpen } = useGlobalStore();


    if (!alertConfig)
        return null;

    const handleConfirm = () => {
        if (alertConfig?.onConfirm) {
            alertConfig.onConfirm();
        }
        updateAlertOpen(false);
    }

    const handleCancel = () => {
        if (alertConfig?.onCancel) {
            alertConfig.onCancel();
        }
        updateAlertOpen(false);
    }

    return (
        <AlertDialog open={alertOpen} onOpenChange={updateAlertOpen}>

            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>
                        {alertConfig.title || "Confirmation Required"}
                    </AlertDialogTitle>
                </AlertDialogHeader>
                <AlertDialogDescription>
                    {alertConfig.description || "Are you sure you want to perform this action?"}
                </AlertDialogDescription>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={handleCancel}>
                        {alertConfig.cancelLabel || "Cancel"}
                    </AlertDialogCancel>
                    <AlertDialogAction onClick={handleConfirm}>
                        {alertConfig.cancelLabel || "Continue"}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>

        </AlertDialog>
    )
}

export { AlertDialogProvider }
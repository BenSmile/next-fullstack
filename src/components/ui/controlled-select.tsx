"use client";

import { ValueLabel } from '@/lib/types/valueLabel';
import { Controller, FieldValues, Path, useFormContext } from 'react-hook-form';
import { Label } from './label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from './select';
import { Button } from './button';
import { X } from 'lucide-react';


type SelectProps<T extends FieldValues> = {
    name: string;
    label: string;
    options?: ValueLabel[];
    placeholder?: string;
    clearable?: boolean;
};

const ControlledSelect = <T extends FieldValues>({
    options = [],
    label,
    name,
    placeholder,
    clearable
}: SelectProps<T>) => {

    const { control } = useFormContext();
    return (
        <div className='w-full'>
            {!!label && (
                <Label className='mb-2' htmlFor={name}>
                    {label}
                </Label>
            )}

            <Controller
                name={name}
                control={control}
                render={({
                    field: { onChange, ...restField },
                    fieldState: { error }
                }) =>
                    <>
                        <Select onValueChange={onChange} {...restField}>
                            <div className="relative flex">
                                <SelectTrigger className='w-full'>
                                    <SelectValue placeholder={placeholder} />
                                </SelectTrigger>
                                {clearable && !!restField.value && (
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => onChange("")}
                                        className="absolute right-8 top-1/2 -translate-y-1/2 grid place-items-center size-5 text-foreground/40 hover:bg-transparent"
                                    >
                                        <X className="w-4 h-4" />
                                    </Button>
                                )}
                            </div>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>{label}</SelectLabel>
                                    {options.map(item => (
                                        <SelectItem key={item.value} value={item.value.toString()}>
                                            {item.label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                        {!!error && (
                            <p className='text-destructive text-sm'>{error.message}</p>
                        )}
                    </>}
            />
        </div>
    );
}

export default ControlledSelect;
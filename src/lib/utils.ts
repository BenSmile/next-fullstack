import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import bcrypt from "bcryptjs";
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


export const toStringSafe = (value: string | number | undefined | unknown): string => {
  return value === null ? "" : String(value);
}

export const toNumberSafe = (value: string | number | undefined | unknown): number => {

  if (value === null) return 0;

  if (typeof value === "number") return value;

  const parsed = Number(value);

  return isNaN(parsed) ? 0 : parsed;
}

const SALT_ROUNDS = 10;

export const hashPassword = async (pwd: string) => {
  return await bcrypt.hash(pwd, SALT_ROUNDS)
}

export const comparePassword = async (pwd: string, hasedhPwd: string) => {
  return await bcrypt.compare(pwd, hasedhPwd)
}
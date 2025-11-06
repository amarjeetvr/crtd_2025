import { z } from 'zod';


export const accountTypeEnum = z.enum(['Super Admin', 'Sub-Admin']);


export const createRequestSchema = z.object({
fullName: z.string().min(2).max(80),
email: z.string().email(),
designation: z.string().min(2).max(80),
accountType: accountTypeEnum,
password: z.string().min(8).max(128),
confirmPassword: z.string().min(8).max(128)
}).refine((d) => d.password === d.confirmPassword, {
message: 'Passwords do not match',
path: ['confirmPassword']
});


export const verifyOtpSchema = z.object({
fullName: z.string().min(2).max(80),
email: z.string().email(),
designation: z.string().min(2).max(80),
accountType: accountTypeEnum,
password: z.string().min(8).max(128),
confirmPassword: z.string().min(8).max(128),
otp: z.string().regex(/^\d{6}$/)
}).refine((d) => d.password === d.confirmPassword, {
message: 'Passwords do not match',
path: ['confirmPassword']
});
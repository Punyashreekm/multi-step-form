import { z } from "zod";

export const personalInfoSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "phone number is too short"),

});

export const professionalInfoSchema = z.object({
    company: z.string().min(1, "Company name is required"),
    position: z.string().min(1, "Position is required"),
    experience: z.enum(["0-1", "3-5", "6-10", "10+"]),
    industry: z.string().min(1, "Industry is required"),
});
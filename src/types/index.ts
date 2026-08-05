import z from "zod";

export const signUpSchema = z.object({
  firstName: z.string({ message: "Frist Name is required" }).trim(),
  lastName: z.string({ message: "Last Name is required" }).trim(),
  email: z
    .string({ message: "Email is required" })
    .email({ message: "Invalid Email" })
    .trim(),
  password: z
    .string({ message: "Password is required" })
    .min(8, "password should be at least 8 charaters long"),
});

export type signUpFileds = z.infer<typeof signUpSchema>;

// SignIn Schema

export const signInSchema = z.object({
  email: z
    .string({ message: "Email is required" })
    .email({ message: "Invalid Email" }),
  password: z
    .string({ message: "Password is required" })
    .min(8, "password should be at least 8 charaters long"),
});
export type SignInFileds = z.infer<typeof signInSchema>;

// code verification schema

export const VerifySchema = z.object({
  code: z
    .string({ message: "Code is required" })
    .length(6, "code verification should be 6 character long"),
});
export type codeFields = z.infer<typeof VerifySchema>;

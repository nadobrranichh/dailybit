import z from "zod";

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

export const registerFormSchema = z
  .object({
    email: z.email(),
    name: z.string().min(2),
    password: z.string().min(8),
    repeatPassword: z.string().min(8),
  })
  .refine((data) => data.password === data.repeatPassword, {
    error: "Passwords do not match",
    path: ["repeatPassword"],
  });

export type LoginFormFields = z.infer<typeof loginSchema>;

export type RegisterFormFields = z.infer<typeof registerFormSchema>;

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

export const taskFormSchema = z.object({
  title: z.string().max(30),
  description: z.string().max(200),
  status: z.enum(["todo", "in progress", "done"]),
});

export type LoginFormFields = z.infer<typeof loginSchema>;

export type RegisterFormFields = z.infer<typeof registerFormSchema>;

export type TaskFormFields = z.infer<typeof taskFormSchema>;

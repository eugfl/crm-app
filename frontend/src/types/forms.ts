import { z } from "zod"

export const loginSchema = z.object({
  username: z.string().min(1, "Usuário obrigatório"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
})

export const registerSchema = z.object({
  username: z.string().min(3, "Mínimo 3 caracteres"),
  email: z.string().email("E-mail inválido"),
  password: z.string().min(6, "Mínimo 6 caracteres"),
})

export const forgotPasswordSchema = z.object({
  email: z.string().email("E-mail inválido"),
})

export const resetPasswordSchema = z
  .object({
    new_password: z.string().min(6, "Mínimo 6 caracteres"),
    confirm_password: z.string(),
  })
  .refine((d) => d.new_password === d.confirm_password, {
    message: "As senhas não coincidem",
    path: ["confirm_password"],
  })

export const clientSchema = z.object({
  full_name: z.string().min(1, "Nome obrigatório"),
  emails: z.array(z.string().email("E-mail inválido")).min(1, "Informe ao menos um e-mail"),
  phones: z.array(z.string().min(1, "Telefone inválido")).min(1, "Informe ao menos um telefone"),
  registered_at: z.string().min(1, "Data obrigatória"),
})

export const contactSchema = z.object({
  full_name: z.string().min(1, "Nome obrigatório"),
  emails: z.array(z.string().email("E-mail inválido")).min(1, "Informe ao menos um e-mail"),
  phones: z.array(z.string().min(1, "Telefone inválido")).min(1, "Informe ao menos um telefone"),
})

export type LoginFormData = z.infer<typeof loginSchema>
export type RegisterFormData = z.infer<typeof registerSchema>
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>
export type ClientFormData = z.infer<typeof clientSchema>
export type ContactFormData = z.infer<typeof contactSchema>
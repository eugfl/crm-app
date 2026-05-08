import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { useRegister } from "@/hooks/useAuth"
import { registerSchema, type RegisterFormData } from "@/types/forms"
import { RegisterView } from "./RegisterView"

export function RegisterPage() {
  const register = useRegister()

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: "", email: "", password: "" },
  })

  function onSubmit(data: RegisterFormData) {
    register.mutate(data)
  }

  return (
    <RegisterView
      form={form}
      onSubmit={onSubmit}
      isLoading={register.isPending}
    />
  )
}

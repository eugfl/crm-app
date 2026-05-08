import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { useForgotPassword } from "@/hooks/useAuth"
import { forgotPasswordSchema, type ForgotPasswordFormData } from "@/types/forms"
import { ForgotPasswordView } from "./ForgotPasswordView"

export function ForgotPasswordPage() {
  const forgotPassword = useForgotPassword()

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  })

  function onSubmit(data: ForgotPasswordFormData) {
    forgotPassword.mutate(data, {
      onSuccess: () => form.reset(),
    })
  }

  return (
    <ForgotPasswordView
      form={form}
      onSubmit={onSubmit}
      isLoading={forgotPassword.isPending}
    />
  )
}
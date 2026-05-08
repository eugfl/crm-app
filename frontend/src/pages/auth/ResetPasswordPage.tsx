import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useNavigate, useSearchParams } from "react-router-dom"
import { toast } from "sonner"

import { useResetPassword } from "@/hooks/useAuth"
import { resetPasswordSchema, type ResetPasswordFormData } from "@/types/forms"
import { ResetPasswordView } from "./ResetPasswordView"

export function ResetPasswordPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const token = searchParams.get("token") ?? ""
  const resetPassword = useResetPassword()

  useEffect(() => {
    if (!token) {
      toast.error("Link inválido ou expirado")
      navigate("/login")
    }
  }, [token, navigate])

  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { new_password: "", confirm_password: "" },
  })

  function onSubmit(data: ResetPasswordFormData) {
    resetPassword.mutate({ token, new_password: data.new_password })
  }

  return (
    <ResetPasswordView
      form={form}
      onSubmit={onSubmit}
      isLoading={resetPassword.isPending}
    />
  )
}
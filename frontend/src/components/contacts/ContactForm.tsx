import { useFormContext } from "react-hook-form"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { ArrayInput } from "@/components/ui/ArrayInput"
import type { ContactFormData } from "@/types/forms"
import { formatters } from "@/lib/formatters"

export function ContactForm() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<ContactFormData>()

  const emails = watch("emails") ?? []
  const phones = watch("phones") ?? []

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="full_name">Nome completo</Label>
        <Input
          id="full_name"
          placeholder="Nome do contato"
          {...register("full_name")}
        />
        {errors.full_name && (
          <p className="text-xs text-destructive">{errors.full_name.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label>E-mails</Label>
        <ArrayInput
          label="E-mails"
          type="email"
          placeholder="email@exemplo.com"
          values={emails}
          onChange={(vals) => setValue("emails", vals, { shouldValidate: true })}
          error={errors.emails?.message ?? errors.emails?.root?.message}
        />
      </div>

      <div className="space-y-1.5">
        <Label>Telefones</Label>
        <ArrayInput
          label="Telefones"
          placeholder="(11) 99999-9999"
          values={phones}
          onChange={(vals) => setValue("phones", vals, { shouldValidate: true })}
          mask={formatters.maskPhone}
          error={errors.phones?.message ?? errors.phones?.root?.message}
        />
      </div>
    </div>
  )
}
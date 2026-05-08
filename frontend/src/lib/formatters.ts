import { format, formatDistanceToNow } from "date-fns"
import { ptBR } from "date-fns/locale"

export const formatters = {
  phone: (value: string) => {
    const digits = value.replace(/\D/g, "")
    if (digits.length <= 10) {
      return digits.replace(/(\d{2})(\d{4})(\d{4})/, "($1) $2-$3")
    }
    return digits.replace(/(\d{2})(\d{5})(\d{4})/, "($1) $2-$3")
  },

  date: (value: string | Date) => {
    return format(new Date(value), "dd/MM/yyyy", { locale: ptBR })
  },

  dateTime: (value: string | Date) => {
    return format(new Date(value), "dd/MM/yyyy HH:mm", { locale: ptBR })
  },

  relativeDate: (value: string | Date) => {
    return formatDistanceToNow(new Date(value), {
      addSuffix: true,
      locale: ptBR,
    })
  },

  maskPhone: (value: string) => {
    const digits = value.replace(/\D/g, "")
    if (digits.length <= 2) return digits
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
    if (digits.length <= 10)
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(
      7,
      11
    )}`
  },
}

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { contactService } from "@/services/contactService"
import type { ContactFormData } from "@/types/forms"

const KEYS = {
  all: (clientId: string) => ["contacts", clientId] as const,
}

export function useContacts(clientId: string) {
  return useQuery({
    queryKey: KEYS.all(clientId),
    queryFn: () => contactService.list(clientId),
    enabled: !!clientId,
  })
}

export function useCreateContact(clientId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: ContactFormData) =>
      contactService.create(clientId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEYS.all(clientId) })
      queryClient.invalidateQueries({ queryKey: ["clients", clientId] })
      toast.success("Contato cadastrado com sucesso")
    },
    onError: () => {
      toast.error("Erro ao cadastrar contato")
    },
  })
}

export function useUpdateContact(clientId: string, contactId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<ContactFormData>) =>
      contactService.update(clientId, contactId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEYS.all(clientId) })
      queryClient.invalidateQueries({ queryKey: ["clients", clientId] })
      toast.success("Contato atualizado com sucesso")
    },
    onError: () => {
      toast.error("Erro ao atualizar contato")
    },
  })
}

export function useDeleteContact(clientId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (contactId: string) =>
      contactService.delete(clientId, contactId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEYS.all(clientId) })
      queryClient.invalidateQueries({ queryKey: ["clients", clientId] })
      toast.success("Contato excluído com sucesso")
    },
    onError: () => {
      toast.error("Erro ao excluir contato")
    },
  })
}
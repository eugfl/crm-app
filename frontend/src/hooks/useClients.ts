import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { clientService } from "@/services/clientService"
import type { ClientFormData } from "@/types/forms"

const KEYS = {
  all: ["clients"] as const,
  detail: (id: string) => ["clients", id] as const,
  report: ["clients", "report"] as const,
}

export function useClients() {
  return useQuery({
    queryKey: KEYS.all,
    queryFn: clientService.list,
  })
}

export function useClient(id: string) {
  return useQuery({
    queryKey: KEYS.detail(id),
    queryFn: () => clientService.getById(id),
    enabled: !!id,
  })
}

export function useClientReport() {
  return useQuery({
    queryKey: KEYS.report,
    queryFn: clientService.report,
  })
}

export function useCreateClient() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: ClientFormData) => clientService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEYS.all })
      toast.success("Cliente cadastrado com sucesso")
    },
    onError: () => {
      toast.error("Erro ao cadastrar cliente")
    },
  })
}

export function useUpdateClient(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<ClientFormData>) =>
      clientService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEYS.all })
      queryClient.invalidateQueries({ queryKey: KEYS.detail(id) })
      toast.success("Cliente atualizado com sucesso")
    },
    onError: () => {
      toast.error("Erro ao atualizar cliente")
    },
  })
}

export function useDeleteClient() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => clientService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KEYS.all })
      toast.success("Cliente excluído com sucesso")
    },
    onError: () => {
      toast.error("Erro ao excluir cliente")
    },
  })
}
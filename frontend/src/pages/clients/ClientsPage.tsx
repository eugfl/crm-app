import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useForm, FormProvider } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { useClients, useCreateClient, useDeleteClient } from "@/hooks/useClients"
import { clientSchema, type ClientFormData } from "@/types/forms"
import { ClientsView } from "./ClientsView"
import type { Client } from "@/types"

export function ClientsPage() {
  const navigate = useNavigate()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [deleteTarget, setDeleteTarget] = useState<Client | null>(null)

  const { data: clients = [], isLoading } = useClients()
  const createClient = useCreateClient()
  const deleteClient = useDeleteClient()

  const form = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      full_name: "",
      emails: [],
      phones: [],
      registered_at: new Date().toISOString().split("T")[0],
    },
  })

  function onSubmit(data: ClientFormData) {
    createClient.mutate(data, {
      onSuccess: () => {
        setIsFormOpen(false)
        form.reset()
      },
    })
  }

  function onDeleteConfirm() {
    if (!deleteTarget) return
    deleteClient.mutate(deleteTarget.id, {
      onSuccess: () => setDeleteTarget(null),
    })
  }

  return (
    <FormProvider {...form}>
      <ClientsView
        clients={clients}
        isLoading={isLoading}
        isFormOpen={isFormOpen}
        onFormOpenChange={(open) => {
          setIsFormOpen(open)
          if (!open) form.reset()
        }}
        onSubmit={form.handleSubmit(onSubmit)}
        isSubmitting={createClient.isPending}
        deleteTarget={deleteTarget}
        onDeleteRequest={setDeleteTarget}
        onDeleteConfirm={onDeleteConfirm}
        isDeleting={deleteClient.isPending}
        onRowClick={(client) => navigate(`/clients/${client.id}`)}
      />
    </FormProvider>
  )
}
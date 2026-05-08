import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useForm, FormProvider } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { useClient, useUpdateClient, useDeleteClient } from "@/hooks/useClients"
import { useCreateContact, useUpdateContact, useDeleteContact } from "@/hooks/useContacts"
import { clientSchema, contactSchema, type ClientFormData, type ContactFormData } from "@/types/forms"
import { ClientDetailView } from "./ClientDetailView"
import type { Contact } from "@/types"

export function ClientDetailPage() {
  const { id = "" } = useParams()
  const navigate = useNavigate()

  const [isEditClientOpen, setIsEditClientOpen] = useState(false)
  const [isContactFormOpen, setIsContactFormOpen] = useState(false)
  const [editingContact, setEditingContact] = useState<Contact | null>(null)
  const [deleteContactTarget, setDeleteContactTarget] = useState<Contact | null>(null)
  const [deleteClientOpen, setDeleteClientOpen] = useState(false)

  const { data: client, isLoading } = useClient(id)
  const updateClient = useUpdateClient(id)
  const deleteClient = useDeleteClient()
  const createContact = useCreateContact(id)
  const updateContact = useUpdateContact(id, editingContact?.id ?? "")
  const deleteContact = useDeleteContact(id)

  const clientForm = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
  })

  const contactForm = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { full_name: "", emails: [], phones: [] },
  })

  function onEditClientOpen() {
    if (!client) return
    clientForm.reset({
      full_name: client.full_name,
      emails: client.emails,
      phones: client.phones,
      registered_at: client.registered_at.split("T")[0],
    })
    setIsEditClientOpen(true)
  }

  function onSubmitClient(data: ClientFormData) {
    updateClient.mutate(data, {
      onSuccess: () => setIsEditClientOpen(false),
    })
  }

  function onContactFormOpen(contact?: Contact) {
    if (contact) {
      setEditingContact(contact)
      contactForm.reset({
        full_name: contact.full_name,
        emails: contact.emails,
        phones: contact.phones,
      })
    } else {
      setEditingContact(null)
      contactForm.reset({ full_name: "", emails: [], phones: [] })
    }
    setIsContactFormOpen(true)
  }

  function onSubmitContact(data: ContactFormData) {
    if (editingContact) {
      updateContact.mutate(data, {
        onSuccess: () => {
          setIsContactFormOpen(false)
          setEditingContact(null)
        },
      })
    } else {
      createContact.mutate(data, {
        onSuccess: () => setIsContactFormOpen(false),
      })
    }
  }

  function onDeleteClientConfirm() {
    deleteClient.mutate(id, {
      onSuccess: () => navigate("/clients"),
    })
  }

  function onDeleteContactConfirm() {
    if (!deleteContactTarget) return
    deleteContact.mutate(deleteContactTarget.id, {
      onSuccess: () => setDeleteContactTarget(null),
    })
  }

  return (
    <FormProvider {...clientForm}>
      <ClientDetailView
        client={client ?? null}
        isLoading={isLoading}
        isEditClientOpen={isEditClientOpen}
        onEditClientOpen={onEditClientOpen}
        onEditClientOpenChange={setIsEditClientOpen}
        onSubmitClient={clientForm.handleSubmit(onSubmitClient)}
        isUpdatingClient={updateClient.isPending}
        contactForm={contactForm}
        isContactFormOpen={isContactFormOpen}
        onContactFormOpen={onContactFormOpen}
        onContactFormOpenChange={(open) => {
          setIsContactFormOpen(open)
          if (!open) setEditingContact(null)
        }}
        editingContact={editingContact}
        onSubmitContact={contactForm.handleSubmit(onSubmitContact)}
        isSubmittingContact={createContact.isPending || updateContact.isPending}
        deleteContactTarget={deleteContactTarget}
        onDeleteContactRequest={setDeleteContactTarget}
        onDeleteContactConfirm={onDeleteContactConfirm}
        isDeletingContact={deleteContact.isPending}
        deleteClientOpen={deleteClientOpen}
        onDeleteClientOpenChange={setDeleteClientOpen}
        onDeleteClientConfirm={onDeleteClientConfirm}
        isDeletingClient={deleteClient.isPending}
        onBack={() => navigate("/clients")}
      />
    </FormProvider>
  )
}
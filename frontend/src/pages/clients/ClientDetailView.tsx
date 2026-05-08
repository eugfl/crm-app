import { type UseFormReturn, FormProvider } from "react-hook-form"
import { ArrowLeft, Pencil, Plus, Trash2 } from "lucide-react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { DataTable } from "@/components/ui/DataTable"
import { ConfirmDialog } from "@/components/ui/ConfirmDialog"
import { PageHeader } from "@/components/layout/PageHeader"
import { ClientForm } from "@/components/clients/ClientForm"
import { ContactForm } from "@/components/contacts/ContactForm"
import type { ClientWithContacts, Contact } from "@/types"
import type { ClientFormData, ContactFormData } from "@/types/forms"
import { formatters } from "@/lib/formatters"
import { motion, AnimatePresence } from "framer-motion"
import { toast } from "sonner"

interface Props {
  client: ClientWithContacts | null
  isLoading: boolean
  isEditClientOpen: boolean
  onEditClientOpen: () => void
  onEditClientOpenChange: (open: boolean) => void
  onSubmitClient: () => void
  isUpdatingClient: boolean
  contactForm: UseFormReturn<ContactFormData>
  isContactFormOpen: boolean
  onContactFormOpen: (contact?: Contact) => void
  onContactFormOpenChange: (open: boolean) => void
  editingContact: Contact | null
  onSubmitContact: () => void
  isSubmittingContact: boolean
  deleteContactTarget: Contact | null
  onDeleteContactRequest: (contact: Contact) => void
  onDeleteContactConfirm: () => void
  isDeletingContact: boolean
  deleteClientOpen: boolean
  onDeleteClientOpenChange: (open: boolean) => void
  onDeleteClientConfirm: () => void
  isDeletingClient: boolean
  onBack: () => void
}

export function ClientDetailView({
  client,
  isLoading,
  isEditClientOpen,
  onEditClientOpen,
  onEditClientOpenChange,
  onSubmitClient,
  isUpdatingClient,
  contactForm,
  isContactFormOpen,
  onContactFormOpen,
  onContactFormOpenChange,
  editingContact,
  onSubmitContact,
  isSubmittingContact,
  deleteContactTarget,
  onDeleteContactRequest,
  onDeleteContactConfirm,
  isDeletingContact,
  deleteClientOpen,
  onDeleteClientOpenChange,
  onDeleteClientConfirm,
  isDeletingClient,
  onBack,
}: Props) {
  if (isLoading || !client) {
    return (
      <div className="flex items-center justify-center py-24">
        <span className="text-muted-foreground text-sm">Carregando...</span>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="text-muted-foreground mb-4 -ml-2 hover:bg-transparent hover:text-foreground group"
        >
          <ArrowLeft className="h-4 w-4 mr-1.5 transition-transform group-hover:-translate-x-1" />
          Voltar
        </Button>

        <PageHeader
          title={client.full_name}
          description={`Registrado ${formatters.relativeDate(client.registered_at)} (${formatters.date(client.registered_at)})`}
          action={
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={onEditClientOpen} className="h-9 px-4">
                <Pencil className="h-4 w-4 mr-2" />
                Editar
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="h-9 px-4 text-destructive hover:text-destructive hover:bg-destructive/10 border-destructive/20"
                onClick={() => onDeleteClientOpenChange(true)}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Excluir
              </Button>
            </div>
          }
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Info do cliente */}
        <Card className="lg:col-span-1 border-border/40 bg-card/50 backdrop-blur-sm h-fit">
          <CardHeader>
            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Detalhes do Cliente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="text-[10px] font-bold uppercase text-muted-foreground/60 mb-2">E-mails</p>
              <div className="flex flex-wrap gap-2">
                {client.emails.map((email) => (
                  <Badge
                    key={email}
                    variant="secondary"
                    className="text-xs cursor-pointer hover:bg-secondary/80 transition-colors truncate max-w-full"
                    onClick={() => {
                      navigator.clipboard.writeText(email)
                      toast.success("E-mail copiado!")
                    }}
                  >
                    {email}
                  </Badge>
                ))}
              </div>
            </div>
            <Separator className="bg-border/40" />
            <div>
              <p className="text-[10px] font-bold uppercase text-muted-foreground/60 mb-2">Telefones</p>
              <div className="flex flex-wrap gap-2">
                {client.phones.map((phone) => (
                  <Badge
                    key={phone}
                    variant="outline"
                    className="text-xs cursor-pointer border-primary/20 text-primary hover:bg-primary/5 transition-colors"
                    onClick={() => {
                      navigator.clipboard.writeText(phone)
                      toast.success("Telefone copiado!")
                    }}
                  >
                    {formatters.phone(phone)}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contatos */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold">Contatos Vinculados</h2>
              <p className="text-sm text-muted-foreground">Gestão de pessoas de contato deste cliente</p>
            </div>
            <Button size="sm" onClick={() => onContactFormOpen()} className="shadow-lg shadow-primary/20">
              <Plus className="h-4 w-4 mr-2" />
              Novo contato
            </Button>
          </div>

          <DataTable
            data={client.contacts}
            emptyMessage="Nenhum contato vinculado ainda"
            columns={[
              {
                header: "Nome",
                accessor: (row) => <span className="font-medium">{row.full_name}</span>
              },
              {
                header: "E-mails",
                accessor: (row) => (
                  <div className="flex flex-wrap gap-1">
                    {row.emails.map((e) => (
                      <Badge
                        key={e}
                        variant="secondary"
                        className="text-xs font-normal cursor-pointer"
                        onClick={(ev) => {
                          ev.stopPropagation()
                          navigator.clipboard.writeText(e)
                          toast.success("E-mail copiado!")
                        }}
                      >
                        {e}
                      </Badge>
                    ))}
                  </div>
                ),
              },
              {
                header: "Telefones",
                accessor: (row) => (
                  <div className="flex flex-wrap gap-1">
                    {row.phones.map((p) => (
                      <Badge
                        key={p}
                        variant="outline"
                        className="text-xs font-normal cursor-pointer border-primary/10"
                        onClick={(ev) => {
                          ev.stopPropagation()
                          navigator.clipboard.writeText(p)
                          toast.success("Telefone copiado!")
                        }}
                      >
                        {formatters.phone(p)}
                      </Badge>
                    ))}
                  </div>
                ),
              },
              {
                header: "",
                accessor: (row) => (
                  <div className="flex justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 hover:bg-accent"
                      onClick={(e) => {
                        e.stopPropagation()
                        onContactFormOpen(row)
                      }}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-destructive/60 hover:text-destructive hover:bg-destructive/10"
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteContactRequest(row)
                      }}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ),
                className: "w-24",
              },
            ]}
          />
        </div>
      </div>

      {/* Modais com animações Radix nativas */}
      <Dialog open={isEditClientOpen} onOpenChange={onEditClientOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Editar cliente</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmitClient} className="space-y-4 pt-2">
            <ClientForm />
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => onEditClientOpenChange(false)} disabled={isUpdatingClient}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isUpdatingClient} className="min-w-[100px]">
                {isUpdatingClient ? "Salvando..." : "Salvar alterações"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <FormProvider {...contactForm}>
        <Dialog open={isContactFormOpen} onOpenChange={onContactFormOpenChange}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>
                {editingContact ? "Editar contato" : "Novo contato"}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={onSubmitContact} className="space-y-4 pt-2">
              <ContactForm />
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => onContactFormOpenChange(false)} disabled={isSubmittingContact}>
                  Cancelar
                </Button>
                <Button type="submit" disabled={isSubmittingContact} className="min-w-[100px]">
                  {isSubmittingContact ? "Salvando..." : "Confirmar"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </FormProvider>

      <ConfirmDialog
        open={!!deleteContactTarget}
        onOpenChange={(open) => !open && onDeleteContactRequest(null!)}
        title="Excluir contato"
        description={`Tem certeza que deseja excluir "${deleteContactTarget?.full_name}"? Esta ação não pode ser desfeita.`}
        onConfirm={onDeleteContactConfirm}
        isLoading={isDeletingContact}
      />

      <ConfirmDialog
        open={deleteClientOpen}
        onOpenChange={onDeleteClientOpenChange}
        title="Excluir cliente"
        description={`Tem certeza que deseja excluir "${client.full_name}"? Todos os contatos e dados vinculados serão removidos permanentemente.`}
        onConfirm={onDeleteClientConfirm}
        isLoading={isDeletingClient}
      />
    </motion.div>
  )
}
import { Plus } from "lucide-react"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { DataTable } from "@/components/ui/DataTable"
import { ConfirmDialog } from "@/components/ui/ConfirmDialog"
import { PageHeader } from "@/components/layout/PageHeader"
import { ClientForm } from "@/components/clients/ClientForm"
import type { Client } from "@/types"
import { formatters } from "@/lib/formatters"
import { toast } from "sonner"
import { Copy } from "lucide-react"

interface Props {
  clients: Client[]
  isLoading: boolean
  isFormOpen: boolean
  onFormOpenChange: (open: boolean) => void
  onSubmit: () => void
  isSubmitting: boolean
  deleteTarget: Client | null
  onDeleteRequest: (client: Client) => void
  onDeleteConfirm: () => void
  isDeleting: boolean
  onRowClick: (client: Client) => void
}

export function ClientsView({
  clients,
  isLoading,
  isFormOpen,
  onFormOpenChange,
  onSubmit,
  isSubmitting,
  deleteTarget,
  onDeleteRequest,
  onDeleteConfirm,
  isDeleting,
  onRowClick,
}: Props) {
  return (
    <div>
      <PageHeader
        title="Clientes"
        description="Gerencie seus clientes e seus contatos"
        action={
          <Button onClick={() => onFormOpenChange(true)}>
            <Plus className="h-4 w-4 mr-2" />
            Novo cliente
          </Button>
        }
      />

      <DataTable
        data={clients}
        isLoading={isLoading}
        emptyMessage="Nenhum cliente cadastrado"
        onRowClick={onRowClick}
        columns={[
          {
            header: "Nome",
            accessor: (row) => (
              <span className="font-semibold text-foreground">{row.full_name}</span>
            ),
          },
          {
            header: "E-mails",
            accessor: (row) => (
              <div className="flex flex-wrap gap-1">
                {row.emails.map((email) => (
                  <Badge
                    key={email}
                    variant="secondary"
                    className="text-xs font-normal group/badge relative"
                    onClick={(e) => {
                      e.stopPropagation()
                      navigator.clipboard.writeText(email)
                      toast.success("E-mail copiado!")
                    }}
                  >
                    {email}
                  </Badge>
                ))}
              </div>
            ),
          },
          {
            header: "Telefones",
            accessor: (row) => (
              <div className="flex flex-wrap gap-1">
                {row.phones.map((phone) => (
                  <Badge
                    key={phone}
                    variant="outline"
                    className="text-xs font-normal border-primary/20 text-primary"
                    onClick={(e) => {
                      e.stopPropagation()
                      navigator.clipboard.writeText(phone)
                      toast.success("Telefone copiado!")
                    }}
                  >
                    {formatters.phone(phone)}
                  </Badge>
                ))}
              </div>
            ),
          },
          {
            header: "Data de registro",
            accessor: (row) => (
              <div className="flex flex-col">
                <span className="text-xs font-medium text-foreground">{formatters.date(row.registered_at)}</span>
                <span className="text-[10px] text-muted-foreground italic">
                  {formatters.relativeDate(row.registered_at)}
                </span>
              </div>
            ),
            className: "whitespace-nowrap",
          },
          {
            header: "",
            accessor: (row) => (
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive/60 hover:text-destructive hover:bg-destructive/10 h-8 px-2"
                onClick={(e) => {
                  e.stopPropagation()
                  onDeleteRequest(row)
                }}
              >
                Excluir
              </Button>
            ),
            className: "w-24 text-right",
          },
        ]}
      />

      {/* Modal de criação */}
      <Dialog open={isFormOpen} onOpenChange={onFormOpenChange}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Novo cliente</DialogTitle>
          </DialogHeader>
          <form onSubmit={onSubmit} className="space-y-4 pt-2">
            <ClientForm />
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => onFormOpenChange(false)}
                disabled={isSubmitting}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Salvando..." : "Salvar"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Confirmação de exclusão */}
      <ConfirmDialog
        open={!!deleteTarget}
        onOpenChange={(open) => !open && onDeleteRequest(null!)}
        title="Excluir cliente"
        description={`Tem certeza que deseja excluir "${deleteTarget?.full_name}"? Todos os contatos vinculados também serão removidos.`}
        onConfirm={onDeleteConfirm}
        isLoading={isDeleting}
      />
    </div>
  )
}
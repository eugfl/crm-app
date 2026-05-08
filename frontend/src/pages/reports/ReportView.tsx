import { useState } from "react"
import { ChevronDown, ChevronRight, FileDown, Search } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import { PageHeader } from "@/components/layout/PageHeader"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { ClientWithContacts } from "@/types"
import { formatters } from "@/lib/formatters"
import { cn } from "@/lib/utils"

interface Props {
  data: ClientWithContacts[]
  isLoading: boolean
}

export function ReportView({ data, isLoading }: Props) {
  const [searchTerm, setSearchTerm] = useState("")
  const [expandedRows, setExpandedRows] = useState<string[]>([])

  const filteredData = data.filter((client) =>
    client.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.emails.some(e => e.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  function toggleRow(id: string) {
    setExpandedRows((prev) =>
      prev.includes(id) ? prev.filter((rid) => rid !== id) : [...prev, id]
    )
  }

  function exportToCSV() {
    // Implementação básica de exportação CSV
    const headers = ["Cliente", "Data Registro", "E-mails Cliente", "Contatos (Nome)", "Contatos (E-mails)"]
    const rows = data.map(client => [
      client.full_name,
      formatters.date(client.registered_at),
      client.emails.join("; "),
      client.contacts.map(c => c.full_name).join("; "),
      client.contacts.map(c => c.emails.join(", ")).join("; ")
    ])

    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n")
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.setAttribute("download", `relatorio_crm_${new Date().getTime()}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Relatório Dinâmico"
        description="Visualização completa de clientes e seus respectivos contatos"
        action={
          <Button variant="outline" onClick={exportToCSV} disabled={isLoading || data.length === 0}>
            <FileDown className="h-4 w-4 mr-2" />
            Exportar CSV
          </Button>
        }
      />

      <div className="flex items-center gap-4 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por nome ou e-mail..."
            className="pl-10 bg-card/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="text-base text-muted-foreground">
          {filteredData.length} registros encontrados
        </div>
      </div>

      <Card className="border-border/40 overflow-hidden bg-card/30 backdrop-blur-sm">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="hover:bg-transparent border-border/60">
              <TableHead className="w-10"></TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>E-mails</TableHead>
              <TableHead>Contatos</TableHead>
              <TableHead className="text-right">Data Registro</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <AnimatePresence>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                    Carregando dados...
                  </TableCell>
                </TableRow>
              ) : filteredData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-muted-foreground">
                    Nenhum dado encontrado para os filtros aplicados.
                  </TableCell>
                </TableRow>
              ) : (
                filteredData.map((client) => (
                  <>
                    <TableRow 
                      key={client.id} 
                      className={cn(
                        "hover:bg-accent/30 cursor-pointer border-border/40 transition-colors",
                        expandedRows.includes(client.id) && "bg-accent/20"
                      )}
                      onClick={() => toggleRow(client.id)}
                    >
                      <TableCell>
                        {expandedRows.includes(client.id) ? (
                          <ChevronDown className="h-4 w-4 text-primary" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        )}
                      </TableCell>
                      <TableCell className="font-semibold">{client.full_name}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {client.emails.slice(0, 2).map(e => (
                            <Badge key={e} variant="secondary" className="text-xs font-normal">{e}</Badge>
                          ))}
                          {client.emails.length > 2 && (
                            <Badge variant="outline" className="text-xs">+{client.emails.length - 2}</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                          {client.contacts.length} contatos
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground text-sm">
                        {formatters.date(client.registered_at)}
                      </TableCell>
                    </TableRow>
                    
                    {expandedRows.includes(client.id) && (
                      <TableRow className="bg-accent/5 hover:bg-accent/5 border-none">
                        <TableCell colSpan={5} className="p-0">
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="px-14 py-4 pb-6">
                              <div className="rounded-lg border border-border/40 bg-background/50 overflow-hidden shadow-sm">
                                <Table>
                                  <TableHeader className="bg-muted/30">
                                    <TableRow className="hover:bg-transparent border-border/40">
                                      <TableHead className="text-xs h-8 uppercase font-bold text-muted-foreground/70">Nome do Contato</TableHead>
                                      <TableHead className="text-xs h-8 uppercase font-bold text-muted-foreground/70">E-mails</TableHead>
                                      <TableHead className="text-xs h-8 uppercase font-bold text-muted-foreground/70">Telefones</TableHead>
                                    </TableRow>
                                  </TableHeader>
                                  <TableBody>
                                    {client.contacts.length === 0 ? (
                                      <TableRow>
                                        <TableCell colSpan={3} className="text-center py-4 text-sm text-muted-foreground italic">
                                          Nenhum contato vinculado a este cliente.
                                        </TableCell>
                                      </TableRow>
                                    ) : (
                                      client.contacts.map((contact) => (
                                        <TableRow key={contact.id} className="border-border/30 hover:bg-accent/20">
                                          <TableCell className="text-base py-3">{contact.full_name}</TableCell>
                                          <TableCell className="py-3">
                                            <div className="flex gap-1 flex-wrap">
                                              {contact.emails.map(e => (
                                                <span key={e} className="text-sm text-muted-foreground underline decoration-primary/30">{e}</span>
                                              ))}
                                            </div>
                                          </TableCell>
                                          <TableCell className="py-3">
                                            <div className="flex gap-1 flex-wrap">
                                              {contact.phones.map(p => (
                                                <span key={p} className="text-sm font-medium text-primary/80">{formatters.phone(p)}</span>
                                              ))}
                                            </div>
                                          </TableCell>
                                        </TableRow>
                                      ))
                                    )}
                                  </TableBody>
                                </Table>
                              </div>
                            </div>
                          </motion.div>
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                ))
              )}
            </AnimatePresence>
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}

import api from "./api"
import type { Client, ClientWithContacts } from "@/types"
import type { ClientFormData } from "@/types/forms"

export const clientService = {
  async list(): Promise<Client[]> {
    const { data } = await api.get<Client[]>("/clients")
    return data
  },

  async getById(id: string): Promise<ClientWithContacts> {
    const { data } = await api.get<ClientWithContacts>(`/clients/${id}`)
    return data
  },

  async report(): Promise<ClientWithContacts[]> {
    const { data } = await api.get<ClientWithContacts[]>("/clients/report")
    return data
  },

  async create(payload: ClientFormData): Promise<Client> {
    const { data } = await api.post<Client>("/clients", payload)
    return data
  },

  async update(id: string, payload: Partial<ClientFormData>): Promise<Client> {
    const { data } = await api.put<Client>(`/clients/${id}`, payload)
    return data
  },

  async delete(id: string): Promise<void> {
    await api.delete(`/clients/${id}`)
  },
}
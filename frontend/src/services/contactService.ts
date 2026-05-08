import api from "./api"
import type { Contact } from "@/types"
import type { ContactFormData } from "@/types/forms"

export const contactService = {
  async list(clientId: string): Promise<Contact[]> {
    const { data } = await api.get<Contact[]>(
      `/clients/${clientId}/contacts`
    )
    return data
  },

  async getById(clientId: string, contactId: string): Promise<Contact> {
    const { data } = await api.get<Contact>(
      `/clients/${clientId}/contacts/${contactId}`
    )
    return data
  },

  async create(clientId: string, payload: ContactFormData): Promise<Contact> {
    const { data } = await api.post<Contact>(
      `/clients/${clientId}/contacts`,
      payload
    )
    return data
  },

  async update(
    clientId: string,
    contactId: string,
    payload: Partial<ContactFormData>
  ): Promise<Contact> {
    const { data } = await api.put<Contact>(
      `/clients/${clientId}/contacts/${contactId}`,
      payload
    )
    return data
  },

  async delete(clientId: string, contactId: string): Promise<void> {
    await api.delete(`/clients/${clientId}/contacts/${contactId}`)
  },
}
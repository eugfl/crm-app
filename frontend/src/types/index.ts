export interface Token {
  access_token: string
  token_type: string
}

export interface User {
  id: string
  username: string
  email: string
  created_at: string
}

export interface Contact {
  id: string
  client_id: string
  full_name: string
  emails: string[]
  phones: string[]
  created_at: string
}

export interface Client {
  id: string
  full_name: string
  emails: string[]
  phones: string[]
  registered_at: string
  created_at: string
}

export interface ClientWithContacts extends Client {
  contacts: Contact[]
}

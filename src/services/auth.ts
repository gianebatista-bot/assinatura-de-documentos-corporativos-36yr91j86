import pb from '@/lib/pocketbase/client'
import type { RecordAuthResponse } from 'pocketbase'
import type { User, UserRole } from '@/types'

// Converte um RecordAuthResponse do PocketBase no User da aplicação e grava o
// token/registro no authStore (o mesmo comportamento de authWithPassword).
function mapRecordToUser(authData: any): User {
  // authData é o RecordAuthResponse completo ({ token, record }). Compatível
  // também com chamadas antigas que passavam apenas o registro do usuário.
  const record = authData?.record ?? authData
  if (!record?.id) {
    throw new Error('Resposta de autenticação inválida do servidor.')
  }
  pb.authStore.save(authData.token ?? record.token ?? '', record)
  const r = record
  return {
    id: r.id,
    email: r.email,
    name: r.name || r.email,
    role: (r.role as UserRole) || 'colaborador',
    cargo: r.cargo || '',
    setor: r.setor || '',
    cpf: r.cpf || '',
    avatar: r.avatar || '',
    created: r.created,
    updated: r.updated,
  }
}

export const authService = {
  getCurrentUser(): User | null {
    if (!pb.authStore.isValid || !pb.authStore.record) {
      return null
    }
    const r = pb.authStore.record
    return {
      id: r.id,
      email: r.email,
      name: r.name || r.email,
      role: (r.role as UserRole) || 'colaborador',
      cargo: r.cargo || '',
      setor: r.setor || '',
      cpf: r.cpf || '',
      avatar: r.avatar || '',
      created: r.created,
      updated: r.updated,
    }
  },

  async login(email: string, pass: string): Promise<User> {
    const authData = await pb.collection('users').authWithPassword(email.trim(), pass)
    // authWithPassword devolve o RecordAuthResponse completo ({ token, record });
    // mapRecordToUser espera exatamente esse formato (grava o token no authStore).
    return mapRecordToUser(authData)
  },

  // Login SEM SENHA do colaborador: rota custom /backend/v1/login-colaborador
  // (pb_hooks/login_colaborador.pb.js). O backend valida o par e-mail+CPF e
  // devolve um auth token nativo do PocketBase para o próprio usuário.
  async loginColaborador(email: string, cpf: string): Promise<User> {
    const authData = await pb.send('/backend/v1/login-colaborador', {
      method: 'POST',
      body: {
        email: email.trim().toLowerCase(),
        cpf: cpf.replace(/\D/g, ''),
      },
    })
    return mapRecordToUser(authData as RecordAuthResponse)
  },

  logout(): void {
    pb.authStore.clear()
  },

  async requestPasswordReset(email: string): Promise<boolean> {
    await pb.collection('users').requestPasswordReset(email.trim())
    return true
  },

  async requestVerification(email: string): Promise<boolean> {
    await pb.collection('users').requestVerification(email.trim())
    return true
  },

  async listUsers(): Promise<User[]> {
    const records = await pb.collection('users').getFullList({
      sort: 'name',
    })
    return records.map((r) => ({
      id: r.id,
      email: r.email,
      name: r.name || r.email,
      role: (r.role as UserRole) || 'colaborador',
      cargo: r.cargo || '',
      setor: r.setor || '',
      cpf: r.cpf || '',
      avatar: r.avatar || '',
      created: r.created,
      updated: r.updated,
    }))
  },

  async createUser(data: {
    email: string
    password: string
    name: string
    role: UserRole
    cargo?: string
    setor?: string
    cpf?: string
    lgpd_aceito?: boolean
    lgpd_aceito_em?: string
  }): Promise<User> {
    const payload = {
      email: data.email.trim(),
      password: data.password,
      passwordConfirm: data.password,
      name: data.name.trim(),
      role: data.role,
      cargo: data.cargo || '',
      setor: data.setor || '',
      lgpd_aceito: data.lgpd_aceito === true,
      lgpd_aceito_em: data.lgpd_aceito_em || '',
      cpf: data.cpf || '',
      emailVisibility: true,
    }
    const rec = await pb.collection('users').create(payload)

    // Tentar solicitar e-mail de verificação se possível
    try {
      await pb.collection('users').requestVerification(data.email.trim())
    } catch {
      // Ignora se o SMTP não estiver configurado no PocketBase
    }

    return {
      id: rec.id,
      email: rec.email,
      name: rec.name || rec.email,
      role: (rec.role as UserRole) || 'colaborador',
      cargo: rec.cargo || '',
      setor: rec.setor || '',
      cpf: rec.cpf || '',
      avatar: rec.avatar || '',
      created: rec.created,
      updated: rec.updated,
    }
  },

  async registerColaborador(data: {
    email: string
    name: string
    cpf?: string
    cargo?: string
    setor?: string
    lgpd_aceito?: boolean
    lgpd_aceito_em?: string
  }): Promise<User> {
    // Forçar estritamente o papel "colaborador" para impedir criação de conta
    // de coordenadora. O colaborador não usa senha (entra por e-mail+CPF):
    // uma senha aleatória é gerada aqui apenas para satisfazer o campo
    // obrigatório do PocketBase — nunca é exibida nem comunicada.
    const senhaAleatoria =
      Math.random().toString(36).slice(2) +
      Math.random().toString(36).slice(2) +
      Math.random().toString(36).slice(2)
    return this.createUser({
      ...data,
      password: senhaAleatoria,
      role: 'colaborador',
    })
  },

  async updateUser(
    id: string,
    data: Partial<{
      name: string
      role: UserRole
      cargo: string
      setor: string
      cpf: string
    }>,
  ): Promise<User> {
    const rec = await pb.collection('users').update(id, data)
    return {
      id: rec.id,
      email: rec.email,
      name: rec.name || rec.email,
      role: (rec.role as UserRole) || 'colaborador',
      cargo: rec.cargo || '',
      setor: rec.setor || '',
      cpf: rec.cpf || '',
      avatar: rec.avatar || '',
      created: rec.created,
      updated: rec.updated,
    }
  },

  async deleteUser(id: string): Promise<boolean> {
    await pb.collection('users').delete(id)
    return true
  },
}

export type UserRole = 'master' | 'contributor' | 'viewer'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  createdAt: Date
}

export interface Permission {
  canCreate: boolean
  canEdit: boolean
  canDelete: boolean
  canPublish: boolean
  canViewCode: boolean
}

export const rolePermissions: Record<UserRole, Permission> = {
  master: {
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canPublish: true,
    canViewCode: true,
  },
  contributor: {
    canCreate: true,
    canEdit: false,
    canDelete: false,
    canPublish: false,
    canViewCode: true,
  },
  viewer: {
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canPublish: false,
    canViewCode: false,
  },
}
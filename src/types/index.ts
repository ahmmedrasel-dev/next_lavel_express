export const USER_ROLES = {
    ADMIN: 'admin',
    USER: 'user',
    AGENT: 'agent'
} as const;

export type ROLES = "admin" | "user" | "agent";

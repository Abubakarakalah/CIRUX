
export enum Role {
  USER = 'user',
  MODEL = 'model',
  SYSTEM = 'system',
}

export interface Message {
  role: Role;
  content: string;
  attachment?: {
    name: string;
    type: string;
    url: string;
  }
}

export enum UserType {
    USER = 'user',
    ADMIN = 'admin',
    VENDOR = 'vendor',
}
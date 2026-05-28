export type Category =
  | 'Productivity'
  | 'Code'
  | 'Writing'
  | 'Research'
  | 'Finance';

export const CATEGORIES: Category[] = [
  'Productivity',
  'Code',
  'Writing',
  'Research',
  'Finance',
];

export type AvatarKey =
  | 'indigo'
  | 'emerald'
  | 'amber'
  | 'rose'
  | 'sky'
  | 'violet';

export interface AvatarPreset {
  key: AvatarKey;
  bg: string;
  ring: string;
  text: string;
}

export const AVATAR_PRESETS: AvatarPreset[] = [
  { key: 'indigo', bg: 'bg-indigo-100', ring: 'ring-indigo-200', text: 'text-indigo-700' },
  { key: 'emerald', bg: 'bg-emerald-100', ring: 'ring-emerald-200', text: 'text-emerald-700' },
  { key: 'amber', bg: 'bg-amber-100', ring: 'ring-amber-200', text: 'text-amber-700' },
  { key: 'rose', bg: 'bg-rose-100', ring: 'ring-rose-200', text: 'text-rose-700' },
  { key: 'sky', bg: 'bg-sky-100', ring: 'ring-sky-200', text: 'text-sky-700' },
  { key: 'violet', bg: 'bg-violet-100', ring: 'ring-violet-200', text: 'text-violet-700' },
];

export interface Agent {
  id: string;
  name: string;
  description: string;
  apiEndpoint: string;
  webhookUrl: string;
  category: Category;
  avatar: AvatarKey;
  sharedWithTeam: boolean;
  addedBy?: string;
  sourceId?: string;
}

export interface User {
  email: string;
  name: string;
}

export interface Message {
  id: string;
  role: 'user' | 'agent';
  text: string;
  timestamp: number;
}

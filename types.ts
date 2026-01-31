
export enum ViewType {
  DASHBOARD = 'DASHBOARD',
  COMPARISON = 'COMPARISON',
  EXPORT = 'EXPORT',
  REFINE = 'REFINE',
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  PRICING = 'PRICING',
  SYSTEM_MONITOR = 'SYSTEM_MONITOR',
  SETTINGS = 'SETTINGS',
  ORCHESTRATION = 'ORCHESTRATION'
}

export interface Kit {
  id: string;
  name: string;
  description: string;
  progress: number;
  lastEdited: string;
  imageUrl: string;
  members: string[];
}

export interface Activity {
  id: string;
  user: string;
  action: string;
  target: string;
  time: string;
  type: 'ASSET' | 'COMMENT' | 'SYSTEM' | 'USER';
  previewUrl?: string;
  comment?: string;
}

export interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  active: boolean;
  color: string;
}

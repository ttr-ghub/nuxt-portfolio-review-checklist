export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
  category: 'sensitive-info' | 'credentials' | 'files' | 'readme' | 'license' | 'git';
}

export interface Project {
  id: string;
  name: string;
  description: string;
  githubUrl?: string;
  memo?: string;
  checklist: ChecklistItem[];
  createdAt: string;
  updatedAt: string;
}

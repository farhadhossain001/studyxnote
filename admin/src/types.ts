export interface User {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

export interface NoteCategory {
  level: string;
  year: string;
  course: string;
  topic?: string;
}

export interface NoteInfo {
  title: string;
  description: string;
  tags: string[];
}

export type NoteType = 'text' | 'image' | 'pdf';

export type NoteFormat = 'text' | 'image' | 'pdf';

export type EducationLevelId = 'school' | 'college' | 'university' | 'competitive';

export interface EducationLevel {
  id: EducationLevelId;
  name: string;
  subtitle: string;
  icon: string;
  color: string;
}

export interface Note {
  id: string;
  title: string;
  subtitle?: string;
  educationLevel: EducationLevelId;
  category: string;
  subject: string;
  subSubject?: string;
  format: NoteFormat;
  size: string;
  rating: number;
  reviewCount: number;
  downloads: number;
  views: number;
  uploadedBy: {
    name: string;
    avatar?: string;
    role: string;
    verified?: boolean;
  };
  uploadDate: string;
  readTime?: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
  summary?: string;
  // Content variants
  textContent?: {
    sections: {
      id: string;
      title: string;
      content: string; // Markdown or HTML formatted text
      callout?: string;
      tableData?: {
        headers: string[];
        rows: string[][];
      };
      examples?: string[];
    }[];
  };
  imageUrls?: string[];
  pdfUrl?: string;
  pdfPagesCount?: number;
  featured?: boolean;
  popular?: boolean;
  latest?: boolean;
  type: 'Summary' | 'Guide' | 'Previous Year Question' | 'Important Question' | 'Complete Note';
}

export interface Course {
  id: string;
  title: string;
  subject: string;
  level: string;
  lessonsCount: number;
  hoursCount: number;
  rating: number;
  reviewsCount: number;
  notesCount: number;
  image: string;
  instructor: string;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  educationLevel: EducationLevelId;
  description: string;
  notesCount: number;
  subjectsCount: number;
  studentsCount: number;
  icon: string;
  subjects: string[];
  courses: {
    title: string;
    notesCount: number;
  }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  institution: string;
  avatar: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface UserComment {
  id: string;
  userName: string;
  userAvatar?: string;
  userRole?: string;
  date: string;
  text: string;
  likes: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail_url: string;
  price: number;
  created_at: string;
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  youtube_id: string;
  order: number;
  is_free: boolean;
}

export interface Purchase {
  id: string;
  user_id: string;
  course_id: string;
  created_at: string;
}

export interface Message {
  role: 'user' | 'model';
  content: string;
}

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Course } from '../types';
import CourseCard from '../components/CourseCard';
import { Search } from 'lucide-react';

const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Beginner Guitar Mastery',
    description: 'Learn the essentials of guitar from scratch. Chords, scales, and your first song in 30 days.',
    thumbnail_url: 'https://images.unsplash.com/photo-1525201548942-c846f0dec14f?q=80&w=1000',
    price: 0,
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    title: 'Acoustic Fingerstyle Basics',
    description: 'Master the art of fingerpicking. Learn common patterns and how to play melody and bass simultaneously.',
    thumbnail_url: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?q=80&w=1000',
    price: 29.99,
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Blues Guitar Improvisation',
    description: 'Dive into the world of blues. Pentatonic scales, soulful bends, and the 12-bar blues structure.',
    thumbnail_url: 'https://images.unsplash.com/photo-1485278537138-4e8911a13c02?q=80&w=1000',
    price: 49.99,
    created_at: new Date().toISOString()
  }
];

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [purchases, setPurchases] = useState<string[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const { data: coursesData } = await supabase.from('courses').select('*');
        const { data: session } = await supabase.auth.getSession();
        
        if (coursesData && coursesData.length > 0) {
          setCourses(coursesData);
        } else {
          setCourses(MOCK_COURSES);
        }

        if (session?.session?.user) {
          const { data: purchasesData } = await supabase
            .from('purchases')
            .select('course_id')
            .eq('user_id', session.session.user.id);
          
          if (purchasesData) {
            setPurchases(purchasesData.map(p => p.course_id));
          }
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setCourses(MOCK_COURSES);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="space-y-4 max-w-xl">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">Learning Paths</h3>
          <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">Structured <span className="text-indigo-400">Mastery</span></h1>
        </div>
        
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder="Search lessons..." 
            className="w-full bg-slate-900 border border-slate-700/50 rounded-xl py-3 pl-12 pr-6 focus:outline-none focus:border-indigo-500 transition-colors text-slate-300 text-sm shadow-inner"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map(course => (
          <CourseCard 
            key={course.id} 
            course={course} 
            isPurchased={purchases.includes(course.id)}
          />
        ))}
      </div>
    </div>
  );
}

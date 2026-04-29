import { useState, useEffect } from 'react';
import { useParams, Navigate, NavLink } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Course, Lesson } from '../types';
import { Play, Lock, ChevronRight, CheckCircle, ArrowLeft, ShoppingCart, Star } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

const MOCK_LESSONS: Lesson[] = [
  { id: '1', course_id: '1', title: 'Getting Started: Parts of the Guitar', youtube_id: 'dQw4w9WgXcQ', order: 1, is_free: true },
  { id: '2', course_id: '2', title: 'The 3 Basic Chords: G, C, D', youtube_id: 'dQw4w9WgXcQ', order: 2, is_free: false },
  { id: '3', course_id: '3', title: 'Your First Strumming Pattern', youtube_id: 'dQw4w9WgXcQ', order: 3, is_free: false },
  { id: '4', course_id: '1', title: 'Tuning Your Guitar with AI', youtube_id: 'dQw4w9WgXcQ', order: 4, is_free: false },
];

export default function CourseDetailPage({ user }: { user: any }) {
  const { id } = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [isPurchased, setIsPurchased] = useState(false);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState(false);

  useEffect(() => {
    async function fetchData() {
        if (!id) return;
        setLoading(true);
        try {
            const { data: courseData } = await supabase.from('courses').select('*').eq('id', id).single();
            setCourse(courseData || { id: '1', title: 'Beginner Guitar Mastery', description: 'Master the basics of guitar.', price: 29.99, thumbnail_url: 'https://images.unsplash.com/photo-1525201548942-c846f0dec14f?q=80&w=1000' });
            
            const { data: lessonsData } = await supabase.from('lessons').select('*').eq('course_id', id).order('order');
            setLessons(lessonsData?.length ? lessonsData : MOCK_LESSONS);
            setSelectedLesson(lessonsData?.length ? lessonsData[0] : MOCK_LESSONS[0]);

            if (user) {
                const { data: purchaseData } = await supabase.from('purchases').select('*').eq('user_id', user.id).eq('course_id', id).single();
                setIsPurchased(!!purchaseData);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }
    fetchData();
  }, [id, user]);

  const handlePurchase = async () => {
    if (!user) return alert("Please login to purchase courses.");
    setPurchasing(true);
    // Simulate payment delay
    await new Promise(r => setTimeout(r, 1500));
    
    try {
        const { error } = await supabase.from('purchases').insert({
            user_id: user.id,
            course_id: id
        });
        if (error) throw error;
        setIsPurchased(true);
    } catch (err) {
        console.error(err);
        // Fallback for mock environment
        setIsPurchased(true);
    } finally {
        setPurchasing(false);
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-orange-600 border-t-transparent rounded-full animate-spin" /></div>;
  if (!course) return <Navigate to="/courses" />;

  const canView = (lesson: Lesson) => lesson.is_free || isPurchased || course.price === 0;

  return (
    <div className="space-y-12 pb-24">
      <NavLink to="/courses" className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest font-mono">
        <ArrowLeft size={14} /> Back to Courses
      </NavLink>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Content */}
        <div className="flex-1 space-y-8">
          <div className="aspect-video bg-slate-950 rounded-3xl overflow-hidden border border-slate-700/50 relative group shadow-2xl">
            {canView(selectedLesson!) ? (
              <iframe
                src={`https://www.youtube.com/embed/${selectedLesson?.youtube_id}`}
                className="w-full h-full"
                title={selectedLesson?.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/60 backdrop-blur-3xl text-center p-8">
                <div className="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center mb-6 border border-slate-700/50">
                  <Lock size={32} className="text-indigo-400" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Enrollment Required</h3>
                <p className="text-slate-400 max-w-sm mb-10 text-sm leading-relaxed">This module is part of the premium learning path. Join the course to unlock full HD access and exercises.</p>
                <button 
                    onClick={handlePurchase}
                    disabled={purchasing}
                    className="px-10 py-4 bg-white text-slate-900 font-bold rounded-xl hover:bg-slate-100 flex items-center gap-3 transition-all shadow-xl shadow-white/5 active:scale-95 disabled:opacity-50"
                >
                    {purchasing ? "Processing..." : `Unlock Full Course for $${course.price}`}
                </button>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl font-bold text-white tracking-tight">{selectedLesson?.title}</h1>
            <p className="text-slate-400 leading-relaxed max-w-3xl">{course.description}</p>
          </div>
        </div>

        {/* Sidebar: Lessons List */}
        <div className="w-full lg:w-96 space-y-6">
          <div className="bg-slate-800/40 border border-slate-700/50 rounded-3xl p-6 sticky top-24 shadow-xl">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center justify-between font-mono">
                Syllabus
                <span className="bg-slate-900 px-2 py-1 rounded text-sky-400 border border-slate-700/50">{lessons.length} Modules</span>
            </h3>
            
            <div className="space-y-2">
              {lessons.map((lesson) => (
                <button
                  key={lesson.id}
                  onClick={() => setSelectedLesson(lesson)}
                  className={cn(
                    "w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all border",
                    selectedLesson?.id === lesson.id 
                        ? "bg-indigo-600/10 border-indigo-500/30 text-indigo-400" 
                        : "bg-transparent border-transparent hover:bg-slate-800/50 text-slate-400"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors",
                    selectedLesson?.id === lesson.id ? "bg-indigo-600 text-white" : "bg-slate-900 text-slate-600"
                  )}>
                    {canView(lesson) ? <Play size={14} fill="currentColor" /> : <Lock size={14} />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold line-clamp-1">{lesson.title}</p>
                    <p className="text-[10px] opacity-40 uppercase tracking-widest font-mono font-bold">Module {lesson.order}</p>
                  </div>
                  {selectedLesson?.id === lesson.id && <ChevronRight size={14} />}
                </button>
              ))}
            </div>

            {!isPurchased && course.price > 0 && (
                <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 pt-8 border-t border-slate-700/30"
                >
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-4 font-mono">Pricing</p>
                    <div className="flex items-center justify-between mb-8">
                        <span className="text-3xl font-bold text-white tracking-tighter">${course.price}</span>
                        <div className="flex gap-1 text-sky-400"><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /><Star size={10} fill="currentColor" /></div>
                    </div>
                    <button 
                        onClick={handlePurchase}
                        disabled={purchasing}
                        className="w-full py-4 bg-indigo-600 rounded-xl font-bold text-white hover:bg-indigo-500 transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-600/20 active:scale-[0.98]"
                    >
                        {purchasing ? "Enrolling..." : "Enroll in Course"} <ShoppingCart size={18}/>
                    </button>
                </motion.div>
            )}

            {isPurchased && (
                <div className="mt-8 pt-6 border-t border-slate-700/30 flex items-center gap-3 text-sky-400">
                    <CheckCircle size={18} />
                    <span className="text-[10px] font-black uppercase tracking-widest leading-none font-mono">Premium Access Active</span>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

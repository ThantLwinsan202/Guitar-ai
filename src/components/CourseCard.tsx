import { NavLink } from 'react-router-dom';
import { Play, Lock, Clock, Star } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  isPurchased?: boolean;
}

export default function CourseCard({ course, isPurchased }: CourseCardProps) {
  return (
    <NavLink 
      to={`/courses/${course.id}`}
      className="group bg-slate-800/40 border border-slate-700/50 rounded-3xl overflow-hidden hover:bg-slate-800/60 hover:border-indigo-500/50 transition-all flex flex-col"
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={course.thumbnail_url} 
          alt={course.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 [email protected] via-transparent to-transparent" />
        <div className="absolute top-4 right-4 flex items-center gap-2">
            {!isPurchased && course.price > 0 ? (
                <div className="px-3 py-1 bg-slate-900/80 backdrop-blur-md border border-slate-700/50 rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 text-slate-300">
                    <Lock size={10} /> Premium
                </div>
            ) : (
                <div className="px-3 py-1 bg-indigo-600 backdrop-blur-md text-white rounded-lg text-[10px] font-bold uppercase tracking-wider">
                    {course.price === 0 ? 'Free Path' : 'Enrolled'}
                </div>
            )}
        </div>
      </div>
      
      <div className="p-6 space-y-4 flex-1 flex flex-col">
        <div className="flex-1">
            <h3 className="text-xl font-bold mb-2 group-hover:text-sky-400 transition-colors line-clamp-1 text-white">{course.title}</h3>
            <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed">{course.description}</p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-700/30 text-[10px] font-bold uppercase tracking-widest text-slate-500 font-mono">
           <div className="flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" /> 12 Lessons
           </div>
           <div className="text-white">
               {course.price === 0 ? 'FREE' : `$${course.price}`}
           </div>
        </div>
      </div>
    </NavLink>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import { Course } from '@/data/mockData';
import { useLmsStore } from '@/store/useLmsStore';
import FloatingCard3D from '@/components/3d/FloatingCard3D';
import { Star, Users, PlayCircle, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const { enrolledCourseIds, setCheckoutCourse } = useLmsStore();
  const isEnrolled = enrolledCourseIds.includes(course.id);
  const firstLessonId = course.chapters[0]?.lessons[0]?.id || 'les-1';

  return (
    <FloatingCard3D className="group flex flex-col h-full bg-slate-950/60 shadow-xl">
      
      {/* Thumbnail Header */}
      <div className="relative w-full h-48 overflow-hidden rounded-t-3xl">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        
        {/* Category Pill */}
        <div className="absolute top-3 left-3 px-3 py-1 rounded-xl glass-pill text-[10px] font-mono font-bold text-cyan-300 border border-cyan-500/30">
          {course.category}
        </div>

        {/* Level Tag */}
        <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-lg bg-slate-900/80 text-[10px] font-bold text-indigo-300 border border-white/10">
          {course.level}
        </div>

        {/* Play Icon Hover Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/40 backdrop-blur-xs">
          <div className="w-12 h-12 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center shadow-lg shadow-cyan-500/50 scale-90 group-hover:scale-100 transition-transform">
            <PlayCircle className="w-6 h-6 fill-current" />
          </div>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-2">
          {/* Instructor Meta */}
          <div className="flex items-center gap-2">
            <img
              src={course.instructor.avatar}
              alt={course.instructor.name}
              className="w-6 h-6 rounded-full object-cover border border-white/20"
            />
            <span className="text-xs text-slate-400 font-medium">{course.instructor.name}</span>
          </div>

          {/* Title */}
          <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2 leading-snug">
            {course.title}
          </h3>

          {/* Subtitle / Description snippet */}
          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {course.subtitle}
          </p>
        </div>

        {/* Rating & Stats */}
        <div className="flex items-center justify-between text-xs text-slate-400 border-t border-white/5 pt-3">
          <div className="flex items-center gap-1 text-amber-400 font-bold">
            <Star className="w-4 h-4 fill-amber-400" />
            <span>{course.rating}</span>
            <span className="text-slate-500 font-normal">({course.reviewsCount})</span>
          </div>
          <div className="flex items-center gap-1.5 font-medium">
            <Users className="w-3.5 h-3.5 text-indigo-400" />
            <span>{course.studentsCount.toLocaleString()} enrolled</span>
          </div>
        </div>

        {/* Progress Bar (If Enrolled) */}
        {isEnrolled && (
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-semibold">
              <span className="text-cyan-400">Enrolled Progress</span>
              <span className="text-slate-300">{course.progressPercentage}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400"
                style={{ width: `${course.progressPercentage}%` }}
              />
            </div>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {course.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md bg-slate-900 text-[10px] font-mono text-slate-400 border border-white/5"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Pricing & Footer Action */}
        <div className="flex items-center justify-between border-t border-white/10 pt-4 mt-auto">
          {!isEnrolled ? (
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-extrabold text-white">${course.price}</span>
                <span className="text-xs text-slate-500 line-through">${course.originalPrice}</span>
              </div>
              <span className="text-[10px] text-emerald-400 font-bold">Save {Math.round((1 - course.price / course.originalPrice) * 100)}%</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Purchased</span>
            </div>
          )}

          {isEnrolled ? (
            <Link
              href={`/learn/${course.id}/${firstLessonId}`}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-indigo-500/20 transition-all"
            >
              <span>Continue</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <button
              onClick={() => setCheckoutCourse(course)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-extrabold shadow-lg shadow-cyan-500/20 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Enroll Now</span>
            </button>
          )}
        </div>

      </div>
    </FloatingCard3D>
  );
}

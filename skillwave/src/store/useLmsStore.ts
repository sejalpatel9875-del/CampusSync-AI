import { create } from 'zustand';
import { Course, MOCK_COURSES, MOCK_LEADERBOARD, MOCK_CERTIFICATES, Certificate } from '@/data/mockData';

export type UserRole = 'student' | 'teacher' | 'admin';

export interface UserNote {
  id: string;
  courseId: string;
  lessonId: string;
  timestamp: string;
  content: string;
  createdAt: string;
}

export interface UserProgress {
  courseId: string;
  lessonId: string;
  completed: boolean;
  videoTimestamp: number;
}

interface LmsStore {
  role: UserRole;
  setRole: (role: UserRole) => void;
  
  isDarkMode: boolean;
  toggleTheme: () => void;

  userXP: number;
  userStreakDays: number;
  addXP: (amount: number) => void;

  courses: Course[];
  enrolledCourseIds: string[];
  enrollCourse: (courseId: string) => void;

  completedLessonIds: string[];
  markLessonCompleted: (lessonId: string) => void;

  notes: UserNote[];
  addNote: (note: Omit<UserNote, 'id' | 'createdAt'>) => void;
  deleteNote: (id: string) => void;

  certificates: Certificate[];
  addCertificate: (cert: Certificate) => void;

  // Checkout modal
  checkoutCourse: Course | null;
  setCheckoutCourse: (course: Course | null) => void;

  // Search filter
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const useLmsStore = create<LmsStore>((set) => ({
  role: 'student',
  setRole: (role) => set({ role }),

  isDarkMode: true,
  toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),

  userXP: 12400,
  userStreakDays: 19,
  addXP: (amount) => set((state) => ({ userXP: state.userXP + amount })),

  courses: MOCK_COURSES,
  enrolledCourseIds: ['course-ai-engine', 'course-3d-webgl'],
  enrollCourse: (courseId) =>
    set((state) => ({
      enrolledCourseIds: state.enrolledCourseIds.includes(courseId)
        ? state.enrolledCourseIds
        : [...state.enrolledCourseIds, courseId],
    })),

  completedLessonIds: ['les-1', 'les-2', 'les-3d-1'],
  markLessonCompleted: (lessonId) =>
    set((state) => ({
      completedLessonIds: state.completedLessonIds.includes(lessonId)
        ? state.completedLessonIds
        : [...state.completedLessonIds, lessonId],
      userXP: state.userXP + 150,
    })),

  notes: [
    {
      id: 'note-1',
      courseId: 'course-ai-engine',
      lessonId: 'les-1',
      timestamp: '04:12',
      content: 'Multi-agent graphs require explicit state edges to prevent cyclic loops.',
      createdAt: '2026-07-29T10:14:00Z',
    },
  ],
  addNote: (noteData) =>
    set((state) => ({
      notes: [
        {
          ...noteData,
          id: `note-${Date.now()}`,
          createdAt: new Date().toISOString(),
        },
        ...state.notes,
      ],
    })),
  deleteNote: (id) =>
    set((state) => ({
      notes: state.notes.filter((n) => n.id !== id),
    })),

  certificates: MOCK_CERTIFICATES,
  addCertificate: (cert) =>
    set((state) => ({
      certificates: [cert, ...state.certificates],
    })),

  checkoutCourse: null,
  setCheckoutCourse: (course) => set({ checkoutCourse: course }),

  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
}));

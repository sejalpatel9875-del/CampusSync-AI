import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export const checkoutSchema = z.object({
  courseId: z.string().min(1, 'Course ID is required'),
  paymentGateway: z.enum(['STRIPE', 'RAZORPAY']),
  couponCode: z.string().optional(),
});

export const quizSubmissionSchema = z.object({
  quizId: z.string().min(1, 'Quiz ID is required'),
  answers: z.record(z.string(), z.number()),
});

export const createCourseSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  subtitle: z.string().min(10, 'Subtitle must be at least 10 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  category: z.string().min(1, 'Category is required'),
  level: z.enum(['Beginner', 'Intermediate', 'Advanced']),
  price: z.number().positive('Price must be greater than 0'),
  originalPrice: z.number().positive('Original price must be greater than 0'),
});

export const noteSchema = z.object({
  courseId: z.string().min(1),
  lessonId: z.string().min(1),
  timestamp: z.string().min(1),
  content: z.string().min(1, 'Note content cannot be empty').max(2000, 'Note max length is 2000 chars'),
});

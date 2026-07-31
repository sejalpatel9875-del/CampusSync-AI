export interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
  pdfNotesUrl?: string;
  isCompleted: boolean;
  type: 'video' | 'quiz' | 'assignment';
  summary?: string;
}

export interface Chapter {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  reviewsCount: number;
  studentsCount: number;
  instructor: {
    name: string;
    avatar: string;
    role: string;
  };
  thumbnail: string;
  price: number;
  originalPrice: number;
  progressPercentage: number;
  chapters: Chapter[];
  badgesEarned?: string[];
  tags: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  avatar: string;
  xp: number;
  streakDays: number;
  badgesCount: number;
}

export interface Certificate {
  id: string;
  courseId: string;
  courseTitle: string;
  studentName: string;
  issueDate: string;
  verificationCode: string;
  scorePercentage: number;
}

export const MOCK_COURSES: Course[] = [
  {
    id: 'course-ai-engine',
    title: 'Full-Stack Autonomous AI Engineering Masterclass',
    subtitle: 'Build LLM Agents, Multi-Agent Swarms, RAG Pipelines & 3D Web Interfaces',
    description: 'Master modern artificial intelligence software engineering. Learn to build agentic workflows, integrate neural API endpoints, design vector search index databases, and deliver high-performance 3D visual frontends.',
    category: 'Artificial Intelligence',
    level: 'Advanced',
    rating: 4.98,
    reviewsCount: 1420,
    studentsCount: 12850,
    instructor: {
      name: 'Dr. Elena Rostova',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      role: 'Principal AI Systems Architect @ NeuralMesh',
    },
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    price: 89,
    originalPrice: 199,
    progressPercentage: 65,
    tags: ['Next.js', 'PyTorch', 'LangChain', 'Three.js', 'Vector DB'],
    chapters: [
      {
        id: 'ch-1',
        title: 'Module 1: Foundations of Agentic AI Architecture',
        lessons: [
          {
            id: 'les-1',
            title: '1.1 Introduction to Modern Multi-Agent Frameworks',
            duration: '14:20',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
            pdfNotesUrl: '/docs/ai_architecture_notes.pdf',
            isCompleted: true,
            type: 'video',
            summary: 'Comprehensive deep dive into multi-agent systems, memory persistence, tool augmentation, and execution graphs.'
          },
          {
            id: 'les-2',
            title: '1.2 Implementing RAG with Vector Embeddings',
            duration: '22:45',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
            pdfNotesUrl: '/docs/vector_rag_guide.pdf',
            isCompleted: true,
            type: 'video',
            summary: 'Learn chunking strategies, dense embeddings, cosine similarity metrics, and hybrid search optimization.'
          },
          {
            id: 'les-3',
            title: '1.3 Agentic Memory & Knowledge Graph Integration',
            duration: '18:10',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
            isCompleted: false,
            type: 'video',
            summary: 'Construct episodic memory loops and graph databases for long-term agent retention.'
          }
        ]
      },
      {
        id: 'ch-2',
        title: 'Module 2: 3D Visualization & Real-time AI Frontends',
        lessons: [
          {
            id: 'les-4',
            title: '2.1 Building WebGL & Three.js Canvas Visualizers',
            duration: '28:15',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
            isCompleted: false,
            type: 'video',
            summary: 'Render 3D neural topologies and interactive particle fields inside Next.js using React Three Fiber.'
          },
          {
            id: 'les-5',
            title: '2.2 Knowledge Check: AI Agent Architecture Quiz',
            duration: '10:00',
            videoUrl: '',
            isCompleted: false,
            type: 'quiz',
            summary: 'Test your understanding of tool calling, memory state, and RAG optimization.'
          }
        ]
      }
    ]
  },
  {
    id: 'course-3d-webgl',
    title: 'Futuristic 3D Web Design & Shader Programming',
    subtitle: 'Craft Apple & Stripe level web applications with Three.js, R3F & Custom GLSL',
    description: 'Elevate your UI design capabilities into the third dimension. Create interactive particle systems, custom lighting shaders, glassmorphism physics, and smooth scroll animations.',
    category: 'Web Development & 3D Design',
    level: 'Intermediate',
    rating: 4.95,
    reviewsCount: 890,
    studentsCount: 8400,
    instructor: {
      name: 'Julian Vance',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      role: 'Creative Tech Lead @ CyberStudio',
    },
    thumbnail: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=800&auto=format&fit=crop&q=80',
    price: 79,
    originalPrice: 149,
    progressPercentage: 30,
    tags: ['WebGL', 'GLSL', 'Three.js', 'Framer Motion', 'Tailwind'],
    chapters: [
      {
        id: 'ch-3d-1',
        title: 'Module 1: Three.js Core & R3F Setup',
        lessons: [
          {
            id: 'les-3d-1',
            title: '1.1 Lighting, Camera Setup, and Orbit Physics',
            duration: '16:40',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
            isCompleted: true,
            type: 'video',
            summary: 'Master point lights, ambient environment maps, perspective cameras, and smooth target damping.'
          },
          {
            id: 'les-3d-2',
            title: '1.2 Custom GLSL Vertex & Fragment Shaders',
            duration: '31:10',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoylikes.mp4',
            isCompleted: false,
            type: 'video',
            summary: 'Write GLSL code for glowing neon waves, holographic noise, and refractive glass materials.'
          }
        ]
      }
    ]
  },
  {
    id: 'course-fintech-hft',
    title: 'High-Frequency Algorithmic Trading Architecture',
    subtitle: 'Build Microsecond Latency Trading Engines in Rust & Node.js',
    description: 'Engineered for developers building financial infrastructure. Learn order book matching engines, Websocket order feeds, low-latency memory management, and automated trading bot strategies.',
    category: 'Fintech & Systems Engineering',
    level: 'Advanced',
    rating: 4.92,
    reviewsCount: 650,
    studentsCount: 4200,
    instructor: {
      name: 'Alexander Sterling',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      role: 'Head of Quantitative Infrastructure @ QuantVanguard',
    },
    thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&auto=format&fit=crop&q=80',
    price: 119,
    originalPrice: 249,
    progressPercentage: 0,
    tags: ['Rust', 'Fintech', 'WebSockets', 'PostgreSQL', 'Redis'],
    chapters: [
      {
        id: 'ch-hft-1',
        title: 'Module 1: Order Book Data Structures',
        lessons: [
          {
            id: 'les-hft-1',
            title: '1.1 Limit Order Book Mechanics & B-Tree Priority Queues',
            duration: '24:00',
            videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
            isCompleted: false,
            type: 'video',
            summary: 'Learn sub-millisecond price-time priority matching algorithms.'
          }
        ]
      }
    ]
  }
];

export const MOCK_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What is the primary role of a Vector Database in a Retrieval-Augmented Generation (RAG) system?',
    options: [
      'To store traditional SQL table joins',
      'To enable semantic search via high-dimensional mathematical embeddings',
      'To compile C++ binaries for GPU execution',
      'To render 3D meshes inside HTML canvases'
    ],
    correctIndex: 1,
    explanation: 'Vector databases store numerical embeddings representing text meaning, allowing sub-second similarity searches across millions of documents.'
  },
  {
    id: 'q2',
    question: 'Which metric is most commonly used to measure proximity between two vector embeddings?',
    options: [
      'Hamming Distance',
      'Cosine Similarity',
      'Manhattan Grid Index',
      'Euclidean Modulo'
    ],
    correctIndex: 1,
    explanation: 'Cosine similarity measures the angle between two vectors in multi-dimensional space, ignoring magnitude differences.'
  },
  {
    id: 'q3',
    question: 'In WebGL and Three.js, what does a Fragment Shader control?',
    options: [
      'The 3D coordinates of vertices in space',
      'The exact RGBA color output of each pixel rendered on screen',
      'The audio frequency of background music',
      'The HTTP response headers from the API'
    ],
    correctIndex: 1,
    explanation: 'Fragment shaders calculate the color, lighting, texture, and transparency of every pixel rasterized on the screen.'
  }
];

export const MOCK_LEADERBOARD: LeaderboardUser[] = [
  { rank: 1, name: 'Sora Takahashi', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80', xp: 14850, streakDays: 24, badgesCount: 18 },
  { rank: 2, name: 'Aryan Sharma (You)', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80', xp: 12400, streakDays: 19, badgesCount: 14 },
  { rank: 3, name: 'Marcus Vance', avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80', xp: 11950, streakDays: 14, badgesCount: 12 },
  { rank: 4, name: 'Aaliyah Chen', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80', xp: 9800, streakDays: 11, badgesCount: 9 },
  { rank: 5, name: 'Devon Miller', avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&auto=format&fit=crop&q=80', xp: 8400, streakDays: 8, badgesCount: 7 }
];

export const MOCK_CERTIFICATES: Certificate[] = [
  {
    id: 'cert-8849',
    courseId: 'course-ai-engine',
    courseTitle: 'Full-Stack Autonomous AI Engineering Masterclass',
    studentName: 'Aryan Sharma',
    issueDate: 'July 28, 2026',
    verificationCode: 'SKW-AI-99482-X7',
    scorePercentage: 98.5
  }
];

export const MOCK_ADMIN_ANALYTICS = {
  totalRevenue: 248900,
  revenueGrowth: '+24.8%',
  activeStudents: 24500,
  studentGrowth: '+18.2%',
  courseCompletions: 14200,
  systemUptime: '99.98%',
  monthlySalesData: [
    { month: 'Jan', revenue: 24000, students: 1800 },
    { month: 'Feb', revenue: 31000, students: 2400 },
    { month: 'Mar', revenue: 42000, students: 3100 },
    { month: 'Apr', revenue: 58000, students: 4500 },
    { month: 'May', revenue: 64000, students: 5200 },
    { month: 'Jun', revenue: 78000, students: 6100 },
    { month: 'Jul', revenue: 92000, students: 7500 }
  ]
};

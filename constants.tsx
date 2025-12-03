import { ToolId, ToolDef, BlogPost } from './types';
import { 
  Timer, Watch, Calculator, Type, Hash, 
  WholeWord, Calendar, Activity, CaseUpper 
} from 'lucide-react';

export const TOOLS: ToolDef[] = [
  {
    id: ToolId.STOPWATCH,
    name: "Online Stopwatch",
    description: "Precise stopwatch with lap functionality for tracking time.",
    icon: Watch,
    badge: "Popular"
  },
  {
    id: ToolId.TIMER,
    name: "Countdown Timer",
    description: "Simple countdown timer with custom alarm settings.",
    icon: Timer,
  },
  {
    id: ToolId.CALCULATOR,
    name: "Basic Calculator",
    description: "Perform quick arithmetic calculations right in your browser.",
    icon: Calculator,
  },
  {
    id: ToolId.QUOTE_GENERATOR,
    name: "Random Quote",
    description: "Get inspired with a new quote every time you click.",
    icon: Type,
    badge: "Viral"
  },
  {
    id: ToolId.WORD_COUNTER,
    name: "Word Counter",
    description: "Count words and characters in real-time as you type.",
    icon: WholeWord,
  },
  {
    id: ToolId.PASSWORD_GENERATOR,
    name: "Password Gen",
    description: "Create strong, secure passwords instantly.",
    icon: Hash,
    badge: "Security"
  },
  {
    id: ToolId.AGE_CALCULATOR,
    name: "Age Calculator",
    description: "Calculate your exact age in years, months, and days.",
    icon: Calendar,
  },
  {
    id: ToolId.BMI_CALCULATOR,
    name: "BMI Calculator",
    description: "Check your Body Mass Index quickly and easily.",
    icon: Activity,
  },
  {
    id: ToolId.CASE_CONVERTER,
    name: "Case Converter",
    description: "Convert text to UPPERCASE, lowercase, or Title Case.",
    icon: CaseUpper,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    title: "How to Use Timers to Increase Productivity",
    summary: "Discover the Pomodoro technique and how breaking work into chunks can change your life.",
    category: "Productivity",
    readTime: "3 min",
    date: "Oct 24"
  },
  {
    id: "2",
    title: "10 Simple Ways to Stay Focused While Studying",
    summary: "Practical tips to eliminate distractions and retain more information.",
    category: "Study",
    readTime: "4 min",
    date: "Oct 22"
  },
  {
    id: "3",
    title: "What Is a Strong Password?",
    summary: "Learn the anatomy of a hack-proof password and why length matters more than complexity.",
    category: "Security",
    readTime: "2 min",
    date: "Oct 20"
  },
  {
    id: "4",
    title: "How to Reduce Stress in 1 Minute",
    summary: "Quick breathing exercises and mental shifts you can do anywhere.",
    category: "Wellness",
    readTime: "1 min",
    date: "Oct 18"
  },
  {
    id: "5",
    title: "Best Free Tools for Students",
    summary: "A curated list of essential online utilities that every student needs bookmarked.",
    category: "Education",
    readTime: "5 min",
    date: "Oct 15"
  },
  {
    id: "6",
    title: "How to Learn Anything Faster",
    summary: "Unlock the secrets of meta-learning and accelerated skill acquisition.",
    category: "Learning",
    readTime: "6 min",
    date: "Oct 10"
  }
];

export const QUOTES = [
  "The only way to do great work is to love what you do. - Steve Jobs",
  "Productivity is never an accident. It is always the result of a commitment to excellence, intelligent planning, and focused effort. - Paul J. Meyer",
  "Starve your distraction and feed your focus.",
  "Your future is created by what you do today, not tomorrow.",
  "Focus on being productive instead of busy. - Tim Ferriss",
  "Simplicity is the ultimate sophistication. - Leonardo da Vinci",
  "Do not wait; the time will never be 'just right'. - Napoleon Hill",
  "Action is the foundational key to all success. - Pablo Picasso"
];

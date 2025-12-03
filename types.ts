import { LucideIcon } from 'lucide-react';

export enum ToolId {
  STOPWATCH = 'stopwatch',
  TIMER = 'timer',
  CALCULATOR = 'calculator',
  QUOTE_GENERATOR = 'quote-generator',
  WORD_COUNTER = 'word-counter',
  PASSWORD_GENERATOR = 'password-generator',
  AGE_CALCULATOR = 'age-calculator',
  BMI_CALCULATOR = 'bmi-calculator',
  CASE_CONVERTER = 'case-converter',
}

export interface ToolDef {
  id: ToolId;
  name: string;
  description: string;
  icon: LucideIcon;
  badge?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  category: string;
  readTime: string;
  date: string;
}

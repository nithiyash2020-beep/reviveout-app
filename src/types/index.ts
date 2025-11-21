export type Screen =
  | 'login'
  | 'home'
  | 'coach'
  | 'doctor'
  | 'chat'
  | 'meditation'
  | 'meditation-player'
  | 'meal-plan'
  | 'exercise'
  | 'health-sync'
  | 'water-tracker'
  | 'move-me'
  | 'reports'
  | 'tools';

export interface MeditationSession {
  id: string;
  user_id: string;
  session_type: string;
  duration_minutes: number;
  completed_at: string;
}

export interface MealPlan {
  id: string;
  user_id: string;
  day_of_week: string;
  meal_type: string;
  protein: number;
  fiber: number;
  carbs: number;
  fat: number;
  calories: number;
  created_at: string;
}

export interface Exercise {
  id: string;
  user_id: string;
  day_of_week: string;
  exercise_name: string;
  sets: number;
  completed: boolean;
  created_at: string;
}

export interface HealthMetric {
  id: string;
  user_id: string;
  metric_type: string;
  value: number;
  recorded_at: string;
}

export interface Appointment {
  id: string;
  user_id: string;
  appointment_type: string;
  scheduled_time: string;
  status: string;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  user_id: string;
  chat_name: string;
  message: string;
  created_at: string;
}

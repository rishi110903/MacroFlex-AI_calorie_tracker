export type FitnessGoal = 'cut' | 'bulk' | 'lean bulk';
export type Gender = 'male' | 'female';

export interface UserDetails {
  weight: number; // in kg
  height: number; // in cm
  age: number;
  gender: Gender;
  goal: FitnessGoal;
}

export interface FoodItem {
  food: string;
  calories: number;
}

export interface MealAnalysis {
  items: FoodItem[];
  totalCalories: number;
}

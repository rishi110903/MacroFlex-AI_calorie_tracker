import React, { useState, useMemo } from 'react';
import { UserDetails, FitnessGoal, Gender } from '../types';
import Logo from './Logo';

interface OnboardingProps {
  onComplete: (details: UserDetails, targetCalories: number) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [details, setDetails] = useState<Omit<UserDetails, 'goal' | 'gender'>>({
    weight: 70,
    height: 175,
    age: 25,
  });
  const [gender, setGender] = useState<Gender>('male');
  const [goal, setGoal] = useState<FitnessGoal>('cut');
  const [targetCalories, setTargetCalories] = useState<number>(2000);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value ? parseInt(value, 10) : 0 }));
  };
  
  const suggestedCalories = useMemo(() => {
    const { weight, height, age } = details;
    if (!weight || !height || !age) return 0;

    let bmr = 0;
    if (gender === 'male') {
        bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else {
        bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    }
    
    const tdee = bmr * 1.375; // Light activity multiplier

    switch(goal) {
        case 'cut': return Math.round(tdee - 300);
        case 'bulk': return Math.round(tdee + 400);
        case 'lean bulk': return Math.round(tdee + 200);
        default: return Math.round(tdee);
    }
  }, [details, gender, goal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (details.weight > 0 && details.height > 0 && details.age > 0 && targetCalories > 0) {
      onComplete({ ...details, gender, goal }, targetCalories);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-8 space-y-8 bg-slate-900/50 backdrop-blur-lg rounded-2xl border border-slate-700/50 shadow-2xl shadow-fuchsia-500/10">
      <div className="text-center">
        <Logo />
        <p className="mt-2 text-slate-400">Let's get to know you to personalize your goals.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="weight" className="block text-sm font-medium text-slate-300">Weight (kg)</label>
              <input type="number" name="weight" id="weight" value={details.weight} onChange={handleInputChange} className="mt-1 block w-full bg-slate-800 border border-slate-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-fuchsia-500 focus:border-fuchsia-500 sm:text-sm" required />
            </div>
            <div>
              <label htmlFor="height" className="block text-sm font-medium text-slate-300">Height (cm)</label>
              <input type="number" name="height" id="height" value={details.height} onChange={handleInputChange} className="mt-1 block w-full bg-slate-800 border border-slate-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-fuchsia-500 focus:border-fuchsia-500 sm:text-sm" required />
            </div>
            <div>
              <label htmlFor="age" className="block text-sm font-medium text-slate-300">Age</label>
              <input type="number" name="age" id="age" value={details.age} onChange={handleInputChange} className="mt-1 block w-full bg-slate-800 border border-slate-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-fuchsia-500 focus:border-fuchsia-500 sm:text-sm" required />
            </div>
        </div>
        
        <div>
            <span className="block text-sm font-medium text-slate-300">Gender</span>
            <div className="mt-2 grid grid-cols-2 gap-3">
                {(['male', 'female'] as Gender[]).map((g) => (
                    <button type="button" key={g} onClick={() => setGender(g)} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${gender === g ? 'bg-fuchsia-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>
                        {g.charAt(0).toUpperCase() + g.slice(1)}
                    </button>
                ))}
            </div>
        </div>

        <div>
            <span className="block text-sm font-medium text-slate-300">Your Goal</span>
            <div className="mt-2 grid grid-cols-3 gap-3">
                {(['cut', 'lean bulk', 'bulk'] as FitnessGoal[]).map((g) => (
                    <button type="button" key={g} onClick={() => setGoal(g)} className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${goal === g ? 'bg-fuchsia-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}>
                        {g.charAt(0).toUpperCase() + g.slice(1)}
                    </button>
                ))}
            </div>
        </div>
        
        <div>
          <label htmlFor="targetCalories" className="block text-sm font-medium text-slate-300">Daily Calorie Target</label>
          <input type="number" name="targetCalories" id="targetCalories" value={targetCalories} onChange={(e) => setTargetCalories(parseInt(e.target.value))} className="mt-1 block w-full bg-slate-800 border border-slate-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-fuchsia-500 focus:border-fuchsia-500 sm:text-sm" required />
          {suggestedCalories > 0 && <p className="mt-2 text-xs text-slate-400">Based on your profile, we suggest ~{suggestedCalories} calories for your goal.</p>}
        </div>

        <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-fuchsia-600 hover:bg-fuchsia-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-fuchsia-500 focus:ring-offset-slate-900 transition-transform duration-200 hover:scale-105">
            Start Tracking
        </button>
      </form>
    </div>
  );
};

export default Onboarding;

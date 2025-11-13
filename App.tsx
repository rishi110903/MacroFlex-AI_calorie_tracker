import React, { useState, useEffect } from 'react';
import { UserDetails, MealAnalysis, FoodItem } from './types';
import Onboarding from './components/Onboarding';
import AnimatedBackground from './components/AnimatedBackground';
import Logo from './components/Logo';
import { analyzeMeals } from './services/geminiService';
import SplashScreen from './components/SplashScreen';

const App: React.FC = () => {
  const [isAppLoading, setIsAppLoading] = useState(true);
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  const [targetCalories, setTargetCalories] = useState<number>(0);
  const [mealInput, setMealInput] = useState<string>('');
  const [analysis, setAnalysis] = useState<MealAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Show splash for 2 seconds, then trigger exit animation
    const timer = setTimeout(() => {
      setIsAppLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // After exit animation (500ms), remove splash from DOM
    if (!isAppLoading) {
      const timer = setTimeout(() => {
        setIsSplashVisible(false);
      }, 500); 
      return () => clearTimeout(timer);
    }
  }, [isAppLoading]);

  const handleOnboardingComplete = (details: UserDetails, target: number) => {
    setUserDetails(details);
    setTargetCalories(target);
  };
  
  const handleAnalyze = async () => {
    if (!mealInput.trim() || !userDetails) return;
    setIsLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      const result = await analyzeMeals(mealInput, userDetails);
      setAnalysis(result);
    } catch (err: any) {
      setError(err.message || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const consumedPercentage = analysis ? (analysis.totalCalories / targetCalories) * 100 : 0;

  const getSuggestion = () => {
    if (!analysis) return null;
    const difference = targetCalories - analysis.totalCalories;
    if (difference > 100) {
      return (
        <div className="p-4 bg-blue-900/50 border border-blue-700 rounded-lg">
          <h3 className="font-semibold text-blue-300">Keep Going!</h3>
          <p className="text-blue-400">You have about {difference} calories left to meet your target. Consider a healthy snack or a larger meal.</p>
        </div>
      );
    } else if (difference < -100) {
      return (
        <div className="p-4 bg-red-900/50 border border-red-700 rounded-lg">
          <h3 className="font-semibold text-red-300">Over Target!</h3>
          <p className="text-red-400">You've exceeded your target by {Math.abs(difference)} calories. Aim for lighter choices for the rest of the day.</p>
        </div>
      );
    } else {
      return (
        <div className="p-4 bg-green-900/50 border border-green-700 rounded-lg">
          <h3 className="font-semibold text-green-300">On Track!</h3>
          <p className="text-green-400">You're right on track with your calorie goal. Great job!</p>
        </div>
      );
    }
  };

  return (
    <>
      <AnimatedBackground />
      {isSplashVisible && <SplashScreen isExiting={!isAppLoading} />}

      <div className={`relative min-h-screen w-full flex items-center justify-center p-4 text-white transition-opacity duration-700 ${!isAppLoading ? 'opacity-100' : 'opacity-0'}`}>
        {!userDetails ? (
          <Onboarding onComplete={handleOnboardingComplete} />
        ) : (
          <div className="w-full max-w-4xl mx-auto space-y-8">
            <header className="flex justify-center">
              <Logo />
            </header>

            <main className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Input Section */}
              <div className="p-8 space-y-6 bg-slate-900/50 backdrop-blur-lg rounded-2xl border border-slate-700/50 shadow-2xl shadow-fuchsia-500/10">
                <h2 className="text-2xl font-bold text-center">Log Your Meals</h2>
                <p className="text-center text-slate-400">List everything you ate today. Be as descriptive as you can for the best results (e.g., "1 cup of black coffee, 2 scrambled eggs with cheese, a bowl of oatmeal with berries").</p>
                <textarea
                  value={mealInput}
                  onChange={(e) => setMealInput(e.target.value)}
                  placeholder="e.g., A chicken salad for lunch, and a protein shake post-workout..."
                  className="w-full h-48 p-4 bg-slate-800 border border-slate-700 rounded-md text-white placeholder-slate-500 focus:ring-2 focus:ring-fuchsia-500 focus:outline-none transition"
                  disabled={isLoading}
                />
                <button
                  onClick={handleAnalyze}
                  disabled={isLoading || !mealInput.trim()}
                  className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-fuchsia-600 hover:bg-fuchsia-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-fuchsia-500 focus:ring-offset-slate-900 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105 disabled:scale-100"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Analyzing...
                    </>
                  ) : 'Flex My Macros'}
                </button>
              </div>

              {/* Results Section */}
              <div className="p-8 space-y-6 bg-slate-900/50 backdrop-blur-lg rounded-2xl border border-slate-700/50 shadow-2xl shadow-fuchsia-500/10">
                <h2 className="text-2xl font-bold text-center">Today's Analysis</h2>
                {error && <div className="p-3 text-center bg-red-900/50 border border-red-700 rounded-md text-red-300">{error}</div>}
                
                {!analysis && !isLoading && !error && (
                  <div className="text-center text-slate-400 py-10">
                    <p>Your calorie breakdown will appear here once you log your meals.</p>
                  </div>
                )}
                
                {isLoading && (
                  <div className="text-center text-slate-400 py-10">
                    <p>AI is working its magic...</p>
                  </div>
                )}

                {analysis && (
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-baseline mb-1">
                        <span className="text-slate-300">Consumed</span>
                        <span className="text-slate-300">Target: {targetCalories} kcal</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2.5">
                        <div className="bg-gradient-to-r from-purple-500 to-fuchsia-500 h-2.5 rounded-full" style={{ width: `${Math.min(consumedPercentage, 100)}%` }}></div>
                      </div>
                      <p className="text-right mt-1 text-2xl font-bold">{analysis.totalCalories} <span className="text-base font-medium text-slate-400">kcal</span></p>
                    </div>
                    
                    <div className="space-y-3 max-h-48 overflow-y-auto pr-2">
                        {analysis.items.map((item: FoodItem, index: number) => (
                            <div key={index} className="flex justify-between items-center text-sm p-2 bg-slate-800/50 rounded-md">
                                <span className="text-slate-300">{item.food}</span>
                                <span className="font-semibold text-white">{item.calories} kcal</span>
                            </div>
                        ))}
                    </div>
                    {getSuggestion()}
                  </div>
                )}
              </div>
            </main>
          </div>
        )}
      </div>
    </>
  );
};

export default App;

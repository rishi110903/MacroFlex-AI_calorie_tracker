import { GoogleGenAI, Type } from "@google/genai";
import { MealAnalysis, UserDetails } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const mealAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    items: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          food: {
            type: Type.STRING,
            description: "The name of the identified food item."
          },
          calories: {
            type: Type.NUMBER,
            description: "The estimated calories for this food item."
          },
        },
        required: ["food", "calories"],
      },
    },
    totalCalories: {
      type: Type.NUMBER,
      description: "The sum of all calories from the items list."
    },
  },
  required: ["items", "totalCalories"],
};

export const analyzeMeals = async (
  mealList: string,
  userDetails: UserDetails
): Promise<MealAnalysis> => {
  const prompt = `
    You are an expert nutrition AI. Your task is to analyze a list of foods and estimate their calorie content with high accuracy.

    User Details for context (do not include these in the output):
    - Age: ${userDetails.age}
    - Weight: ${userDetails.weight} kg
    - Height: ${userDetails.height} cm
    - Gender: ${userDetails.gender}
    - Goal: ${userDetails.goal}

    Analyze the following meal description provided by the user:
    "${mealList}"

    Please identify each food item, estimate its calorie count, and calculate the total. If a quantity isn't specified, use a standard portion size. If you cannot identify an item or it has negligible calories (like water), list it with 0 calories.

    Provide the output in a structured JSON format that adheres to the provided schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: mealAnalysisSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsedJson = JSON.parse(jsonText);
    
    // Basic validation to ensure the parsed object matches our expected type
    if (parsedJson && Array.isArray(parsedJson.items) && typeof parsedJson.totalCalories === 'number') {
        return parsedJson as MealAnalysis;
    } else {
        throw new Error("Invalid JSON structure received from API.");
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to analyze meals. The AI model might be unavailable or the input is invalid.");
  }
};

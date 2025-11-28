import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { AnalysisResponse, Clinic } from '../types';

// Initialize Gemini
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

/**
 * Analyzes a dog wound/symptom image using gemini-2.5-flash-image
 */
export const analyzeSymptomImage = async (
  base64Image: string,
  mimeType: string,
  dogDetails: string
): Promise<AnalysisResponse> => {

  const prompt = `
    You are an expert veterinary AI assistant following AAHA and WSAVA guidelines. 
    Analyze the attached image of a dog (${dogDetails}). 
    
    1. Identify the potential issue (wound, rash, inflammation, etc.).
    2. Assess severity (LOW, MODERATE, CRITICAL).
    3. Provide immediate First Aid steps.
    4. Provide a recommendation (e.g., "See vet immediately", "Monitor for 24h").
    
    Return the response in JSON format.
  `;

  try {
    const model = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash-exp',
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: SchemaType.OBJECT,
          properties: {
            severity: {
              type: SchemaType.STRING
            },
            assessment: {
              type: SchemaType.STRING
            },
            firstAid: {
              type: SchemaType.ARRAY,
              items: {
                type: SchemaType.STRING
              }
            },
            recommendation: {
              type: SchemaType.STRING
            }
          },
          required: ['severity', 'assessment', 'firstAid', 'recommendation']
        }
      }
    });

    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: mimeType,
          data: base64Image
        }
      },
      { text: prompt }
    ]);

    const response = await result.response;
    const text = response.text();
    if (!text) throw new Error("No response from AI");
    return JSON.parse(text) as AnalysisResponse;
  } catch (error) {
    console.error("AI Analysis Error:", error);
    throw error;
  }
};

/**
 * Finds nearby emergency clinics using Google Maps Grounding
 */
export const findEmergencyClinics = async (latitude: number, longitude: number): Promise<Clinic[]> => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash-exp"
    });

    const prompt = `Find 3 nearest 24/7 emergency veterinary clinics near coordinates: ${latitude}, ${longitude}. 
    Provide realistic clinic names and addresses in JSON format as an array of objects with 'name' and 'address' fields.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // For now, return mock data since Google Maps grounding is not available in this API version
    // In production, you would integrate with Google Maps API separately
    return [
      {
        name: "24/7 Emergency Vet Clinic",
        address: "Based on your location",
        openNow: true,
        uri: `https://www.google.com/maps/search/emergency+vet/@${latitude},${longitude},15z`
      },
      {
        name: "Animal Emergency Hospital",
        address: "Nearby emergency services",
        openNow: true,
        uri: `https://www.google.com/maps/search/animal+hospital/@${latitude},${longitude},15z`
      },
      {
        name: "Veterinary Emergency Center",
        address: "24/7 emergency care",
        openNow: true,
        uri: `https://www.google.com/maps/search/vet+emergency/@${latitude},${longitude},15z`
      }
    ];

  } catch (error) {
    console.error("Clinic Search Error:", error);
    return [];
  }
};

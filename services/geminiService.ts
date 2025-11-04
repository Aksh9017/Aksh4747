import { GoogleGenAI, Type } from "@google/genai";
import type { SearchQuery, TravelDeal } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const travelDealSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      provider: {
        type: Type.STRING,
        description: "The name of the travel booking platform, e.g., 'MakeMyTrip', 'Goibibo'.",
      },
      price: {
        type: Type.NUMBER,
        description: "The ticket price in INR.",
      },
      duration: {
        type: Type.STRING,
        description: "The total travel duration, e.g., '2h 30m' for flights, '8h' for buses.",
      },
      details: {
        type: Type.STRING,
        description: "Brief details about the trip, e.g., 'Direct Flight', 'AC Sleeper', 'Vande Bharat Express'.",
      },
      bookingUrl: {
        type: Type.STRING,
        description: "A valid, stable URL to the provider's homepage or main search page for the specified travel type (e.g., 'https://www.redbus.in/', 'https://www.makemytrip.com/flights/'). Do NOT attempt to create pre-filled search URLs as they are unreliable.",
      },
    },
    required: ["provider", "price", "duration", "details", "bookingUrl"],
  },
};

export const fetchTravelDeals = async (query: SearchQuery): Promise<TravelDeal[]> => {
  const prompt = `
    Find the best travel deals for a ${query.type} from "${query.from}" to "${query.to}" on ${query.date}.
    Compare prices across various popular Indian platforms like MakeMyTrip, Goibibo, EaseMyTrip, ClearTrip, RedBus, and IRCTC.
    Provide at least 5 to 7 distinct options with different providers and varied price points.
    
    For the 'bookingUrl', provide a valid and stable URL to the provider's main search page or homepage. 
    For example, for a flight search on MakeMyTrip, use 'https://www.makemytrip.com/flights/'. For a bus search on RedBus, use 'https://www.redbus.in/'.
    
    IMPORTANT: Do NOT create pre-filled search URLs by adding parameters like 'from', 'to', or 'date'. These links are unreliable. Only provide the base search page URL.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: travelDealSchema,
      },
    });

    const jsonText = response.text.trim();
    const deals = JSON.parse(jsonText) as TravelDeal[];
    // Sort deals by price ascending
    return deals.sort((a, b) => a.price - b.price);
  } catch (error) {
    console.error("Error fetching travel deals from Gemini API:", error);
    throw new Error("Failed to parse travel deals from AI response.");
  }
};
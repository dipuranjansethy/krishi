import OpenAI from "openai";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key" 
});

export interface ChatResponse {
  response: string;
  language: string;
}

export class OpenAIService {
  async getChatResponse(message: string, language: string = "en"): Promise<ChatResponse> {
    try {
      const systemPrompt = language === "hi" ? 
        "आप एक कृषि विशेषज्ञ हैं जो भारतीय किसानों की मदद करते हैं। मंडी भाव, मौसम, फसल की सलाह, और कृषि तकनीकों के बारे में सटीक जानकारी दें। हिंदी में जवाब दें।" :
        "You are an agricultural expert helping Indian farmers. Provide accurate information about mandi prices, weather, crop advice, and farming techniques. Respond in simple, farmer-friendly language.";

      // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user",
            content: message
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      });

      return {
        response: response.choices[0].message.content || "Sorry, I couldn't understand your question.",
        language
      };
    } catch (error) {
      console.error("OpenAI API error:", error);
      
      // Fallback responses
      const fallbackResponses = {
        hi: "मुझे खुशी होगी आपकी मदद करने में। कृपया अपना सवाल दोबारा पूछें या हमारे हेल्पलाइन 1800-XXX-XXXX पर कॉल करें।",
        en: "I'd be happy to help you with your farming questions. Please try asking again or call our helpline 1800-XXX-XXXX."
      };

      return {
        response: fallbackResponses[language as keyof typeof fallbackResponses] || fallbackResponses.en,
        language
      };
    }
  }

  async analyzeSoilQuery(query: string): Promise<string> {
    try {
      // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a soil analysis expert. Provide specific recommendations for soil health, fertilizers, and crop selection based on the farmer's query. Keep responses practical and actionable."
          },
          {
            role: "user",
            content: query
          }
        ],
        max_tokens: 300
      });

      return response.choices[0].message.content || "Please contact our soil experts for detailed analysis.";
    } catch (error) {
      console.error("Soil analysis error:", error);
      return "For detailed soil analysis, please book our soil testing service or call our helpline.";
    }
  }
}

export const openaiService = new OpenAIService();

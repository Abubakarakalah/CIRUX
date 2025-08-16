
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { USER_SYSTEM_PROMPT, ADMIN_SYSTEM_PROMPT, VENDOR_SYSTEM_PROMPT } from '../constants';
import { UserType } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

let chat: Chat;

const getSystemPrompt = (userType: UserType) => {
    switch(userType) {
        case UserType.ADMIN:
            return ADMIN_SYSTEM_PROMPT;
        case UserType.VENDOR:
            return VENDOR_SYSTEM_PROMPT;
        case UserType.USER:
        default:
            return USER_SYSTEM_PROMPT;
    }
}

export const startChat = (userType: UserType) => {
  const systemInstruction = getSystemPrompt(userType);
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction,
      maxOutputTokens: 500,
    },
  });
};

export const streamMessage = async (message: string): Promise<AsyncGenerator<GenerateContentResponse>> => {
  if (!chat) {
    // Default to user if chat hasn't been started
    startChat(UserType.USER);
  }
  
  // The API seems to have a limit on input tokens, this is a client-side guard
  const MAX_INPUT_TOKENS = 200; 
  if (message.length > MAX_INPUT_TOKENS * 4) { // Rough approximation
      message = message.substring(0, MAX_INPUT_TOKENS * 4);
  }

  const result = await chat.sendMessageStream({ message });
  return result;
};
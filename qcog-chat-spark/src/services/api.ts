
import { ApiResponse } from "@/types/chat";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

// Function to securely store API token
export function storeApiToken(token: string): void {
  localStorage.setItem("databricks_api_token", token);
}

// Function to retrieve API token
export function getApiToken(): string | null {
  return localStorage.getItem("databricks_api_token");
}

// Function to check if API token exists
export function hasApiToken(): boolean {
  return !!getApiToken();
}

// Function to clear API token
export function clearApiToken(): void {
  localStorage.removeItem("databricks_api_token");
}

// Function to send message to AI via Supabase Edge Function
export async function sendMessageToAI(message: string): Promise<ApiResponse> {
  const token = getApiToken();
  
  if (!token) {
    toast.error("API token not found. Please set your Databricks API token.");
    return { message: "API token not found", status: 401 };
  }
  
  try {
    console.log("Sending request to Supabase Edge Function...");
    
    // Call the Supabase Edge Function
    const { data, error } = await supabase.functions.invoke('databricks-proxy', {
      body: { message, token }
    });
    
    if (error) {
      console.error("Edge function error:", error);
      toast.error("Failed to get response from AI. Please try again.");
      return { message: `Error: ${error.message}`, status: 500 };
    }
    
    console.log("Edge function response:", data);
    
    // Extract the message from the standardized response format
    if (data && data.candidates && data.candidates[0]) {
      return { 
        message: data.candidates[0].content || "Empty response from API", 
        status: 200 
      };
    } else if (data && typeof data === 'object') {
      // Try to extract any text content from the response
      const possibleTextFields = ['text', 'content', 'message', 'response'];
      for (const field of possibleTextFields) {
        if (data[field] && typeof data[field] === 'string') {
          return {
            message: data[field],
            status: 200
          };
        }
      }
      
      // If we have a response but don't understand the format, convert to string
      const responseText = JSON.stringify(data);
      console.warn("Could not extract message from response format:", responseText);
      
      return { 
        message: "I received a response but couldn't understand it properly. Here's what I got: " + responseText.substring(0, 100),
        status: 200 
      };
    } else {
      console.error("Unexpected API response format:", data);
      return { 
        message: "Received unexpected response format from API", 
        status: 200 
      };
    }
  } catch (error) {
    console.error("Error sending message to API:", error);
    toast.error("Failed to get response from AI. Please try again.");
    return { 
      message: `Error connecting to AI service: ${error instanceof Error ? error.message : 'Unknown error'}`, 
      status: 500 
    };
  }
}

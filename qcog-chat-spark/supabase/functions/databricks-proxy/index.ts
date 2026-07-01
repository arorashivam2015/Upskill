import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const DATABRICKS_API_URL = "https://dbc-c5b686e7-f3be.cloud.databricks.com/serving-endpoints/agents_mvp-default-measures_agent_trial6/invocations";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Get the request body and Databricks API token
    const requestData = await req.json();
    const { message, token } = requestData;
    
    if (!token) {
      return new Response(
        JSON.stringify({ error: "API token is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log("Proxying request to Databricks API...");
    
    const requestBody = {
      messages: [
        {
          role: "user",
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    };
    
    // Forward the request to Databricks API
    const response = await fetch(DATABRICKS_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Databricks API error:", errorText);
      return new Response(
        JSON.stringify({ error: `Databricks API error: ${response.status} - ${errorText}` }),
        { status: response.status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    console.log("Databricks API response received:", JSON.stringify(data).substring(0, 300));
    
    // Extract the text response based on the specific format from the log
    let textResponse = "";
    
    // Handle the specific format seen in the error log
    if (data.messages && Array.isArray(data.messages) && data.messages.length > 0) {
      const assistantMessage = data.messages.find(msg => msg.role === "assistant");
      if (assistantMessage && assistantMessage.content) {
        textResponse = assistantMessage.content;
      }
    } 
    // Keep existing fallback formats
    else if (data.candidates && Array.isArray(data.candidates) && data.candidates.length > 0) {
      textResponse = data.candidates[0].content || "";
    } 
    else if (data.choices && Array.isArray(data.choices) && data.choices.length > 0) {
      textResponse = data.choices[0].message?.content || data.choices[0].text || "";
    }
    else if (data.content) {
      textResponse = data.content;
    }
    else if (data.data && data.data.content) {
      textResponse = data.data.content;
    }
    
    if (!textResponse) {
      console.error("Could not extract text response from API format:", JSON.stringify(data).substring(0, 500));
      textResponse = "I couldn't process the response from the AI. Please try again.";
    }

    // Return the standardized response
    return new Response(
      JSON.stringify({ candidates: [{ content: textResponse }] }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in edge function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

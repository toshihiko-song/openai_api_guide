import openai from "../configs/openAI.js";
import {
  CONSIZE_ANSWER,
  SAMPLE_QUESTION,
  SYSTEM_GUIDE,
} from "../constants/prompts.js";

export const calculateCost = (response) => {
  const inputTokenPrice = 0.15 / 1_000_000;
  const outputTokenPrice = 0.6 / 1_000_000;

  const inputTokens = response.usage.input_tokens;
  const outputTokens = response.usage.output_tokens;

  return inputTokens * inputTokenPrice + outputTokens * outputTokenPrice;
};
export const askAI = async (prompt) => {
  const response = await openai.responses.create({
    model: "gpt-4o-mini",
    input: [
      {
        role: "system",
        content: SYSTEM_GUIDE,
      },

      //sample question- shot prompting
      { role: "user", content: SAMPLE_QUESTION },
      // sanple response
      { role: "assistant", content: CONSIZE_ANSWER },
      {
        role: "user",
        content: prompt,
      },
    ],
    max_output_tokens: 100,
  });

  console.log("Open AI API cost:", calculateCost(response));

  return response.output_text;
};

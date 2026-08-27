import openai from '../configs/openAI.js';
import conversationStore from '../store/conversation.store.js';
import { getConversation } from './conversation.service.js';

export const calculateCost = (response) => {
    const inputTokenPrice = 0.15 / 1_000_000;
    const outputTokenPrice = 0.6 / 1_000_000;

    const inputTokens = response.usage.input_tokens;
    const outputTokens = response.usage.output_tokens;

    return inputTokens * inputTokenPrice + outputTokens * outputTokenPrice;
};

export const askAI = async (conversationID, prompt) => {
    // get conversation

    const conversation = getConversation(conversationID);

    console.log(JSON.stringify(conversation));

    const newConvo = [...conversation];
    newConvo.push({role: 'user', content: prompt});

    const response = await openai.responses.create({
        model: 'gpt-4o-mini',
        input: newConvo,
        max_output_tokens: 100,
    });

    console.log('Open AI API cost:', calculateCost(response));

    //update conversation
    //add user prompt and response
    newConvo.push({role: 'assistant', content: response.output_text});

    conversationStore.set(conversationID, newConvo);

    return response.output_text;
};

import { askAI } from '../services/openai.service.js';
import { createConversation } from '../services/conversation.service.js';

export const createNewConversation = (req, res) => {
    return res.json({
        id: createConversation(),
    });
};

export const openAIController = async (req, res) => {
    const conversationID = req.query.conversationID;
    const { prompt } = req.body;

    console.log('XTEST', req.body);

    if (!prompt) {
        throw new Error('Prompt is missing');
    }

    const response = await askAI(conversationID, prompt);

    return res.status(200).json({
        response,
    });
};

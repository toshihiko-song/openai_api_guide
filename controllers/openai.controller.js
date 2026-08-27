import {askAI} from '../services/openai.service.js';

export const openAIController = async (req, res) => {
    console.log('XTEST',req.body);
    const {prompt} = req.body;


    if(!prompt) {
        throw new Error("Prompt is missing");
    }


    const response = await askAI(prompt);

    return res.status(200).json({
        response
    });
}
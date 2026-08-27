import {Router} from 'express';
import {openAIController} from '../controllers/openai.controller.js';

const router = Router();

router.post('/ask', openAIController);

export default router;

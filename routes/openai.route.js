import { Router } from 'express';
import {
    openAIController,
    createNewConversation,
} from '../controllers/openai.controller.js';

const router = Router();

router.post('/conversation', createNewConversation);
router.post('/ask', openAIController);

export default router;

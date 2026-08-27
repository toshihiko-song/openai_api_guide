import { randomUUID } from 'node:crypto';
import conversationStore from '../store/conversation.store.js';
import {
    CONSISE_ANSWER,
    SAMPLE_QUESTION,
    SYSTEM_GUIDE,
} from '../constants/prompts.js';

export const createConversation = () => {
    console.log('creating convo..');
    const id = randomUUID();

    conversationStore.set(id, [
        //guardrails
        { role: 'system', content: SYSTEM_GUIDE },
        //give samples(few-shot-prompting)
        { role: 'user', content: SAMPLE_QUESTION },
        { role: 'assistant', content: CONSISE_ANSWER },
    ]);

    return id;
};

export const getConversation = (id) => {
    if (!conversationStore.has(id)) {
        throw new Error(`conversation: ${id} id not found`);
    }

    return conversationStore.get(id);
};

import express from 'express';
import openAIRoutes from './routes/openai.route.js';

const app = express();

const port = 3000;

app.use(express.json());

//declare routes
app.use('/api/ai', openAIRoutes);

app.listen(port, () => {
    console.log(`App listening to port ${port}`);
});

import express from 'express';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// AI Hire Advisor Endpoint using Gemini API
app.post('/api/ai-advisor', async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(503).json({ 
        error: 'Gemini API key not configured, using smart fallback advisor' 
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `
You are an expert heavy plant equipment & soil compaction engineer for Madidis Group Holdings (Pty) Ltd.
Analyze this site requirement/query: "${query}".

Recommend equipment package from our fleet catalog:
Available Fleet IDs:
- rammer-compactor-75kg (75kg Petrol Upright Rammer - cohesive soil, clay, deep trenches)
- plate-compactor-90kg (90kg Vibratory Plate Compactor - gravel, asphalt, paving bedding)
- trench-tamper-4stroke (Narrow 230mm trench tamper - utility conduits, narrow slots)
- sino-roller-12ton (12-Ton Smooth Drum Vibratory Roller - major road sub-base, earthwork pads)
- cat-320-excavator (CAT 20-Ton Hydraulic Excavator - bulk digging, rock excavation, trenching)
- tlb-backhoe-loader (JCB 3CX TLB Loader - versatile 4x4 loader & backhoe)
- generator-100kva (100kVA Silent Diesel Generator - site power)
- mobile-light-tower (Mobile Light Tower - 360 night illumination)

Respond ONLY with valid JSON in this structure:
{
  "summary": "Brief summary of recommended approach",
  "suggestedEquipmentIds": ["id1", "id2"],
  "reasoning": "Professional technical explanation of why these machines suit the soil/depth/site specs.",
  "recommendedHireType": "wet" or "dry"
}
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text || '';
    const parsed = JSON.parse(text);
    return res.json(parsed);

  } catch (error) {
    console.error('AI Advisor error:', error);
    return res.status(500).json({ error: 'Failed to generate AI advice' });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Madidis Group Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

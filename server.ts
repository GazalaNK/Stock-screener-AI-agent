import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { KARNATAKA_STARTUPS } from './src/data/karnatakaStartups.ts';
import {
  generateStartupMemo,
  runScreenerAgentChat,
} from './server/geminiAgent.ts';
import type { ScreeningCriteria } from './src/types/startup.ts';
import { DEFAULT_CRITERIA } from './src/utils/signalEngine.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, count: KARNATAKA_STARTUPS.length });
});

app.get('/api/startups', (_req, res) => {
  res.json({
    count: KARNATAKA_STARTUPS.length,
    startups: KARNATAKA_STARTUPS,
  });
});

function formatGeminiError(err: unknown): { status: number; message: string } {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes('GEMINI_API_KEY')) {
    return { status: 400, message: msg };
  }
  if (msg.includes('403') || msg.includes('PERMISSION_DENIED')) {
    return {
      status: 403,
      message:
        'Gemini API permission denied. Please verify your API key in Settings > Secrets.',
    };
  }
  if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message:
        'Gemini API quota reached. Please retry shortly or check your API key quota in Settings > Secrets.',
    };
  }
  if (msg.includes('API_KEY_INVALID') || msg.includes('400')) {
    return {
      status: 400,
      message: `Gemini API request error: ${msg}`,
    };
  }
  return { status: 500, message: msg || 'Unexpected AI agent error.' };
}

app.post('/api/agent/chat', async (req, res) => {
  try {
    const { message, previousInteractionId, activeCriteria, history } =
      req.body ?? {};
    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'A non-empty message is required.' });
      return;
    }

    const result = await runScreenerAgentChat({
      message: message.trim(),
      previousInteractionId:
        typeof previousInteractionId === 'string'
          ? previousInteractionId
          : null,
      activeCriteria: (activeCriteria as ScreeningCriteria) ?? DEFAULT_CRITERIA,
      history: Array.isArray(history) ? history : [],
    });

    res.json(result);
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

app.post('/api/agent/analyze-startup', async (req, res) => {
  try {
    const { startupId, criteria } = req.body ?? {};
    if (!startupId || typeof startupId !== 'string') {
      res.status(400).json({ error: 'startupId is required.' });
      return;
    }

    const memo = await generateStartupMemo({
      startupId,
      criteria: (criteria as ScreeningCriteria) ?? DEFAULT_CRITERIA,
    });
    res.json(memo);
  } catch (err) {
    const formatted = formatGeminiError(err);
    res.status(formatted.status).json({ error: formatted.message });
  }
});

async function startServer() {
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Karnataka Alpha Screener server running on port ${port}`);
  });
}

startServer();

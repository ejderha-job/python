import { fileURLToPath } from 'node:url';
import express from 'express';
import { counterStore } from './store.js';

const app = express();

app.use(express.json());

app.get('/counter', (req, res) => {
  res.json({ value: counterStore.get() });
});

app.post('/counter/increment', (req, res) => {
  res.json({ value: counterStore.increment() });
});

app.post('/counter/reset', (req, res) => {
  res.json({ value: counterStore.reset() });
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

const port = Number(process.env.PORT) || 3001;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  app.listen(port, () => {
    console.log(`counter listening on http://localhost:${port}`);
  });
}

export { app };

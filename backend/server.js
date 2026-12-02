import express from 'express';
import cors from 'cors';
import applicationsRouter from './routes/applications.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Allow requests from the React frontend running on another port (e.g. localhost:5173)
app.use(cors());

// Automatically parse incoming JSON request bodies into req.body
app.use(express.json());

// Simple health-check endpoint to verify the server is running
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'JobTrack API is running.' });
});

// Mount all /api/applications routes
app.use('/api/applications', applicationsRouter);

// Handle unknown routes with a JSON 404 response
app.use((req, res) => {
  res.status(404).json({ error: 'API route not found.' });
});

// Global error handler so malformed JSON or unexpected errors return clean JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON in request body.' });
  }

  console.error('Unexpected server error:', err);
  return res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, () => {
  console.log(`JobTrack backend running at http://localhost:${PORT}`);
});

import { useState } from 'react';
import api, { getQuoteById } from './api';
import './App.css';

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchRandomQuote() {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get('/api/quotes/random');
      setQuote(res.data);
      console.log(res);
    } catch (err) {
      setError('Could not reach the backend — check §6 troubleshooting below.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function fetchQuoteById() {
  setLoading(true);
  setError(null);

  try {
    const res = await getQuoteById(3);
    setQuote(res.data);
  } catch (err) {
    setError('Could not fetch quote #3');
    console.error(err);
  } finally {
    setLoading(false);
  }
}

  return (
    <div className="app">
      <h1 className="txt">💡Dev Quote Board</h1>
      <p className="sub">Powered By Express API</p>

      {error && <p className="error">{error}</p>}

      {quote && (
        <div className="quote-card">
          <p className="quote-text">"{quote.text}"</p>
          <p className="quote-author">— {quote.author}</p>
        </div>
      )}

      <button onClick={fetchRandomQuote} disabled={loading}>
        {loading ? 'Loading...' : '🔄 New Random Quote'}
      </button>
      <button onClick={fetchQuoteById} disabled={loading}>Show Quote #3</button>
    </div>
  );
}

export default App;
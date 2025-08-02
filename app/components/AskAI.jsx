'use client';
import { useState } from 'react';

export default function AskAI() {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const ask = async () => {
  setLoading(true);
  setAnswer('');
  try {
    const res = await fetch(process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question }),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error('API Error:', res.status, errorText);
      throw new Error('Failed to fetch from AI');
    }

    const data = await res.json();
    console.log('AI response:', data);

    const aiAnswer = data.answer || 'No response from AI';
    setAnswer(aiAnswer);

    //Save to MongoDB via your Node.js API route
    await fetch('http://localhost:5000/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, answer: aiAnswer }),
    });

  } catch (err) {
    console.error('Fetch Error:', err);
    setAnswer('Error fetching response. Check console for details.');
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="mt-6">
      <h2 className="text-xl font-bold mb-2">Ask AI</h2>
      <div className="flex gap-2 mb-2">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="flex-grow border p-2 rounded"
          placeholder="Ask something"
        />
        <button
          onClick={ask}
          disabled={loading || !question.trim()}
          className="bg-green-600 text-white px-4 py-2 rounded disabled:opacity-60"
        >
          {loading ? 'Asking...' : 'Ask'}
        </button>
      </div>
      {answer && (
        <div className="bg-gray-700 p-3 rounded whitespace-pre-wrap">
          <strong>Answer:</strong> {answer}
        </div>
      )}
    </div>
  );
}

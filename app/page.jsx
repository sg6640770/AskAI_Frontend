"use client"
import { useEffect, useState } from 'react';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import AskAI from './components/AskAI';

export default function Home() {
  const [feedbacks, setFeedbacks] = useState([]);

  const addFeedback = (newFb) => {
    setFeedbacks(prev => [newFb, ...prev]);
  };

  useEffect(() => {
    const fetchFeedbacks = async () => {
      const res = await fetch('http://localhost:5000/api/feedbacks');
      const data = await res.json();
      setFeedbacks(data);
    };
    fetchFeedbacks();
  }, []);

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">AskAI + FeedBack Tracker</h1>
        <AskAI />
      <FeedbackForm onAdd={addFeedback} />
      <FeedbackList feedbacks={feedbacks} />
      
    </main>
  );
}

'use client';

const FeedbackList = ({ feedbacks }) => {
  if (!feedbacks.length) return <p className="text-gray-500">No feedback yet.</p>;

  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-2">Submitted Feedbacks</h2>
      <ul className="space-y-2">
        {feedbacks.map((fb, index) => (
          <li key={index} className="border p-3 rounded bg-white shadow">
            <p className="font-bold text-gray-700">{fb.name}</p>
            <p className="text-gray-700">{fb.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FeedbackList;

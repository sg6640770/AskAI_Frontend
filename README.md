# AskAI Frontend 🔍🤖

This is the frontend for the **AskAI** project — a smart AI assistant and feedback tracker for course-related queries.

Built with **Next.js 14 (App Router)** and **Tailwind CSS**, it allows users to:
- Ask general course-related questions to AI (via Gemini Pro using n8n)
- Instantly receive clean, summarized responses
- Submit feedback and view previous feedback

---

## 🛠 Tech Stack

- **Next.js 14** (App Router)
- **React**
- **Tailwind CSS**
- **REST API** (Node.js/Express)
- **MongoDB** (for feedback + AI logs)
- **n8n** (integrated with Gemini AI)

---

## 🚀 Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/yourusername/askai.git
   cd askai/app
Install dependencies

bash
Copy
Edit
npm install
Create environment variables

Inside the app/ folder, create a .env.local file:

env
Copy
Edit
NEXT_PUBLIC_N8N_WEBHOOK_URL=http://localhost:5678/webhook-test/feedback-ai
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api
Make sure:

The n8n webhook URL is valid and points to your Gemini AI workflow.

The backend API (Express) is running on port 5000.

Run the development server

bash
Copy
Edit
npm run dev
Open your browser at: http://localhost:3000

✨ Features
✅ Ask course-related queries using Gemini AI (via n8n)

✍️ Summarized answers (under 100 words, clean formatting)

💬 Submit feedback

📋 View all feedback stored in MongoDB

🧠 Logs all Q&A data to MongoDB via the backend

📁 Folder Structure
cpp

app/
├── components/
│   ├── AskAI.jsx         // AI question/answer interface
│   ├── FeedbackForm.jsx  // Form to submit feedback
│   └── FeedbackList.jsx  // Display feedbacks
├── page.jsx              // Main app entry
├── globals.css           // Tailwind CSS styles
└── layout.jsx            // Shared layout component
🤝 Contributing
Pull requests and suggestions are welcome. Feel free to fork and improve the project!

📄 License
This project is licensed under the MIT License.

👤 Author
Made by Sumit Gupta – @sg6640770



Let me know if you'd like me to personalize the GitHub username or add Netlify/Vercel deployment instruction.


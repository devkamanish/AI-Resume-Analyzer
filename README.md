# Resumetric (AI Resume Analyzer)

![Resumetric Preview]![alt text](image.png)

**Resumetric** is an advanced, AI-powered resume analysis tool designed to help candidates optimize their resumes for Applicant Tracking Systems (ATS) and human recruiters. By simply uploading a PDF resume and providing a target job description, Resumetric generates deep, actionable insights to maximize your hiring potential.

## 🚀 Key Features

- **Instant ATS Scoring:** Get a comprehensive ATS compatibility score based on modern filtering algorithms.
- **AI-Powered Insights:** Uses advanced AI (Claude 3.7 Sonnet) to evaluate your resume against a specific job title and description.
- **Detailed Feedback Categories:**
  - **Tone & Style:** Ensure your professional voice is confident and appropriate.
  - **Content & Impact:** Highlight achievements rather than just listing responsibilities.
  - **Structure & Readability:** Optimize formatting for quick scanning.
  - **Skills Alignment:** Identify missing keywords from the job description.
- **Seamless Resume Upload:** Client-side PDF-to-image conversion for fast and secure processing.
- **Persistent History:** Keep track of all previously analyzed resumes and their scores.
- **Authentication:** Secure user authentication and personal data storage out of the box.

## 🛠 Tech Stack

- **Frontend Framework:** React 19 + React Router v7 (SPA Mode)
- **Styling:** Tailwind CSS v4 + Tailwind Animate
- **Backend as a Service (BaaS):** [Puter.js](https://puter.com/) for:
  - Secure Authentication (`puter.auth`)
  - Cloud File Storage (`puter.fs`)
  - Key-Value Database (`puter.kv`)
  - AI Model Integration (`puter.ai.chat`)
- **PDF Processing:** PDF.js (Client-side rendering)
- **Deployment:** Ready for Vercel

## 💻 Local Development

Follow these steps to run Resumetric on your local machine.

### Prerequisites
- Node.js 20 or higher
- npm or yarn

### 1. Clone & Install

```bash
# Clone the repository (if applicable)
git clone https://github.com/devkamanish/AI-Resume-Analyzer.git
cd ai-resume-analyzer

# Install dependencies
npm install
```

### 2. Start the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`. 
*Note: Because this project uses Puter.js for backend services, no local database or `.env` configuration is required! Puter securely handles authentication and storage via the user's browser session.*

## 🌍 Deployment (Vercel)

Resumetric is configured as a Single Page Application (SPA) and is incredibly easy to deploy on Vercel.

1. Create a new project on [Vercel](https://vercel.com).
2. Import your Git repository.
3. Vercel will automatically detect the build command (`npm run build`).
4. **No Environment Variables are needed!**
5. Click **Deploy**.

*The included `vercel.json` ensures that deep-linking (e.g., `/resume/:id`) works perfectly by routing all traffic to `index.html`.*

## 📁 Project Structure

\`\`\`text
├── app/
│   ├── components/      # Reusable UI components (Navbar, ScoreGauge, etc.)
│   ├── lib/             # Utilities (Puter wrapper, PDF to Image converter)
│   ├── routes/          # Application pages (Home, Upload, Resume Review, Auth)
│   ├── root.tsx         # Main application shell and layout
│   ├── routes.ts        # Route configuration
│   └── app.css          # Global Tailwind styles and variables
├── constants/           # AI Prompts and structural constants
├── public/              # Static assets (Images, Icons, PDF.js worker)
├── vercel.json          # Vercel deployment configuration
└── vite.config.ts       # Vite and React Router configuration
\`\`\`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

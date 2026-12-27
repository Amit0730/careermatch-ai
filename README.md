# CareerMatch AI

Compares a resume with a job description and shows how well they match, which skills are missing and what to improve. Built with Next.js and Google Gemini.

![The upload form for a resume and a job description](docs/screenshot.png)

## What it shows

- An overall match score, with separate scores for skills, experience, projects, keywords and education
- Strong matches, partial matches, and missing skills by priority
- Suggestions for the resume
- Topics to prepare for the interview
- The details it read from the resume and the job description

The scores are an AI estimate. They are not a real applicant tracking system and do not predict whether you get the job.

## How it works

1. You upload a resume (up to 5 MB) and paste the job description. **Load Demo** fills in an example job.
2. `src/app/api/analyze/route.ts` reads the text of the resume and sends it to Gemini together with the job description.
3. Gemini must answer in a fixed JSON structure, which the page shows in four tabs.

The app has no database and stores nothing itself. The text of the resume is sent to Google for the analysis.

## Run it locally

You need Node.js 20.9 or newer.

```bash
git clone https://github.com/Amit0730/careermatch-ai.git
cd careermatch-ai
npm install
npm run dev
```

Open http://localhost:3000.

Create a file named `.env.local` with your key. The analysis does not work without it:

```bash
GEMINI_API_KEY=your_key
```

Get a key from [Google AI Studio](https://aistudio.google.com/apikey). Never commit this file.

Optional: `GEMINI_MODEL` picks another model. The default is `gemini-3.5-flash-lite`.

## Limits

- The resume must be a PDF or TXT file that contains text. Scanned pages cannot be read.

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Google Gen AI SDK

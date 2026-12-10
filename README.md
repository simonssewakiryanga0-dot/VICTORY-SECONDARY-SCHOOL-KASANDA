# Victory Secondary School Kassanda — Website

A premium, responsive school website built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide icons, React Router, Recharts and React Hook Form.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Important content notes

- School history, leadership names, contact details and achievements are intentionally marked as placeholders until verified by the school.
- Fee figures: Day scholar UGX 250,000 and hosteler UGX 570,000 are included as supplied. UGX 200,000 and UGX 450,000 remain unassigned and are flagged for verification in `src/data/fees.ts`.
- Application and contact forms save to browser local storage for demonstration. They do not send data to the school.
- Photography uses demonstration stock imagery. Replace with authentic school photographs before publishing.
- News and events are clearly marked demonstration content.

## Backend preparation

Data lives in `src/data`, typed interfaces live in `src/types`, and forms are isolated in reusable components. Replace the local-storage submission helpers with API calls when a backend is available.

# Mystic India

[![CI](https://github.com/Deepanshu954/Mystic_India/actions/workflows/ci.yml/badge.svg)](https://github.com/Deepanshu954/Mystic_India/actions/workflows/ci.yml)

**Explore every Indian state through its culture, food, festivals and heritage, and plan your own trip day by day.**

**[Open the live site](https://mystic-india.netlify.app/)** · React · TypeScript · Tailwind CSS · Gemini API

## What you can do

- **Browse 37 states and union territories**, filter them by region and save your favourites.
- **Look into the details:** dishes with ingredients, art forms and their history, festivals and heritage sites.
- **Plan a trip.** Type "5 days in Kerala", and the Trip Assistant fills in every day from that state's own sights, dishes and art forms. Then change whatever you like.
- **Ask the guide.** A chat, answered by Google's Gemini, for questions about travelling in India.
- **Light and dark, phone and desktop.**

Accounts and the cab form are demos. An account is stored only in the visitor's browser and has no password, and no cab is ever booked.

## Run it

You need Node.js 22.

```bash
git clone https://github.com/Deepanshu954/Mystic_India.git
cd Mystic_India
npm install
npm run dev
```

Then open http://localhost:8080. Everything except the chat works.

For the chat, copy `.env.example` to `.env`, add a [Gemini API key](https://aistudio.google.com/apikey), and start the site with
`npx netlify dev` instead.

## Check it

```bash
npm run lint
npm test
npm run build   # also checks the types
```

All three run on every pull request.

## How it is built

```mermaid
flowchart LR
    Browser["Website<br/>React + TypeScript"] -->|loads when opened| Pages["One bundle per page"]
    Browser --> Data["State data<br/>part of the site"]
    Browser --> Storage["Browser storage<br/>demo account, trips"]
    Browser -->|"POST /api/chat"| Function["Netlify function"]
    Function -->|with the API key| Gemini["Gemini API"]
```

- **The API key stays on the server.** The page only talks to [a small function](netlify/functions/chat.ts), which checks the messages and adds the key.
- **Pages load when they are opened,** and the 3D star background loads last, because it is large and only decoration.
- **The Trip Assistant is plain code, not AI** ([`itinerary.ts`](src/lib/itinerary.ts)). It answers at once, costs nothing and can be tested for every state.
- **Demo accounts live in one file** ([`account.ts`](src/lib/account.ts)), so a real backend could replace it without touching the pages.

| Folder | Contents |
|---|---|
| `src/pages` | One file per page |
| `src/components` | Sections, trip planner, chat window and basic controls |
| `src/data` | States, art forms, festivals, heritage sites, journeys |
| `src/lib` | Accounts, trip planning, chat, contact |
| `netlify/functions`, `api` | The chat function, for Netlify and for Vercel |

## Deploy

The site runs on Netlify ([`netlify.toml`](netlify.toml)) and on Vercel ([`vercel.json`](vercel.json)). Set `GEMINI_API_KEY` in the environment variables of each to turn the chat on.

## Credits

Made by [Deepanshu Chauhan](https://github.com/Deepanshu954) with [contributors](https://github.com/Deepanshu954/Mystic_India/graphs/contributors).

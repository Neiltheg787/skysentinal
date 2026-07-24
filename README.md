# SkySentinel

SkySentinel is an AI-powered airspace intelligence dashboard for small aircraft.
It combines a React pilot dashboard, Supabase Edge Function analysis, OpenAI
vision responses, ElevenLabs voice playback, and an RTSP frame capture service.

## Repository structure

- `skysentinel-client-main` - Main Vite/React dashboard.
- `skysentinel-rtsp-frame-capture-main` - RTSP frame monitor and local frame server.
- `skysentinel-github-profile` - GitHub profile branding assets and copy.

## Required environment variables

Frontend:

```sh
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Supabase Edge Function:

```sh
OPENAI_API_KEY=
ELEVEN_LABS_API_KEY=
ELEVEN_LABS_VOICE_ID=
```

RTSP server:

```sh
RTSP_URL=
```

## Run locally

Install and start the main dashboard:

```sh
cd skysentinel-client-main
npm install
npm run dev
```

Install and start the RTSP monitor:

```sh
cd skysentinel-rtsp-frame-capture-main
npm install
npm run dev
```

Install and start the RTSP frame server:

```sh
cd skysentinel-rtsp-frame-capture-main/rtsp-server
npm install
npm start
```

## Build

```sh
cd skysentinel-client-main
npm run build

cd ../skysentinel-rtsp-frame-capture-main
npm run build
```

# SkySentinel

SkySentinel is an AI-powered airspace intelligence dashboard for small aircraft.
It analyzes camera frames, displays detected aircraft on a radar view, and plays
voice feedback for the pilot.

## How can I edit this code?

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd skysentinel-client

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

## Environment variables

Frontend Supabase configuration is read from Vite environment variables:

```sh
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_TWITCH_PARENT=
```

OpenAI and ElevenLabs are used by the Supabase Edge Function and must remain
server-side:

```sh
OPENAI_API_KEY=
ELEVEN_LABS_API_KEY=
ELEVEN_LABS_VOICE_ID=
```

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS
- Supabase Edge Functions
- OpenAI
- ElevenLabs

## How can I deploy this project?

Deploy the Vite client with the required `VITE_SUPABASE_URL` and
`VITE_SUPABASE_PUBLISHABLE_KEY` values from your fresh Supabase project. Set
`VITE_TWITCH_PARENT` to the hostname that serves the client. Deploy the `chat`
Edge Function with `OPENAI_API_KEY`, `ELEVEN_LABS_API_KEY`, and optionally
`ELEVEN_LABS_VOICE_ID` set as Supabase secrets.

# SkySentinel RTSP Frame Capture

SkySentinel RTSP Frame Capture displays frames served by the local RTSP frame
server. The server currently preserves the original demo-frame behavior and
serves `frame.png` from `GET /frame`.

## How can I edit this code?

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd skysentinel-rtsp-frame-capture

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

## RTSP environment variable

If RTSP streaming is enabled in the server implementation, the stream URL is read
from:

```sh
RTSP_URL=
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
- Express

## How can I deploy this project?

Deploy the Vite monitor and the RTSP frame server with the same routes used
locally. Keep `RTSP_URL` in the server environment rather than committing it.

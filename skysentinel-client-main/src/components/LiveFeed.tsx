import React from 'react';

const LiveFeed = () => {
  const twitchParent = import.meta.env.VITE_TWITCH_PARENT || window.location.hostname;

  return (
    <div className="relative w-full h-full bg-black/20 rounded-md overflow-hidden">
      <iframe
        src={`https://player.twitch.tv/?channel=0xmmbd&parent=${encodeURIComponent(twitchParent)}&autoplay=true`}
        height="100%"
        width="100%"
        allowFullScreen
        className="absolute inset-0"
      />
    </div>
  );
};

export default LiveFeed;

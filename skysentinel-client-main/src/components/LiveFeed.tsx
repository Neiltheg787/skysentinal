import React, {useState} from 'react';

const LiveFeed = () => {
  const [hasVideoError, setHasVideoError] = useState(false);

  return (
    <div className="relative w-full h-full bg-black/20 rounded-md overflow-hidden">
      {hasVideoError ? (
        <div className="absolute inset-0 flex items-center justify-center text-sm text-gray-400">
          Camera feed unavailable
        </div>
      ) : (
        <video
          src="/cockpit.mp4"
          autoPlay
          loop
          muted
          playsInline
          onError={() => setHasVideoError(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      )}
      <div className="absolute top-4 right-4 z-10 rounded-full bg-red-600 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white shadow-lg shadow-red-950/40">
        <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-white animate-pulse"/>
        LIVE
      </div>
    </div>
  );
};

export default LiveFeed;

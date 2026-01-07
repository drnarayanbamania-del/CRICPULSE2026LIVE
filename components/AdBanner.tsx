import React, { useEffect } from 'react';

export const AdBanner: React.FC = () => {
  useEffect(() => {
    // Create script element dynamically
    const script = document.createElement('script');
    script.src = "https://pl28422059.effectivegatecpm.com/f8c3c3d59390453fce7303b34dfe76ac/invoke.js";
    script.async = true;
    script.dataset.cfasync = "false";
    
    // Append to body to ensure it executes and finds the container
    document.body.appendChild(script);

    return () => {
      // Cleanup script tag on unmount
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="w-full flex justify-center items-center py-6 mt-4 animate-slide-up">
      {/* Ad Container must match the ID expected by the script */}
      <div id="container-f8c3c3d59390453fce7303b34dfe76ac"></div>
    </div>
  );
};
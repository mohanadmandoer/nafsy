import React, { useEffect } from 'react';

const GoogleSearch: React.FC = () => {
  useEffect(() => {
    // Check if script is already there to avoid duplicates
    const existingScript = document.getElementById('google-cse-script');
    
    if (!existingScript) {
      const script = document.createElement('script');
      script.id = 'google-cse-script';
      script.src = 'https://cse.google.com/cse.js?cx=a4df4f054dc974873';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto p-4 bg-white rounded-lg shadow-sm min-h-[500px]">
      <div className="gcse-search"></div>
      
      {/* CSS Override for Google Custom Search to match Teal theme */}
      <style>{`
        .gsc-control-cse {
          padding: 1rem !important;
          border-color: transparent !important;
          background-color: transparent !important;
        }
        .gsc-search-button-v2 {
          background-color: #0F766E !important; /* Teal 700 */
          border-color: #0F766E !important;
          border-radius: 0.375rem !important; /* Tailwind rounded-md */
        }
        .gsc-search-button-v2:hover {
          background-color: #115E59 !important; /* Teal 800 */
        }
        .gsc-input-box {
          border-radius: 0.375rem !important;
          border: 1px solid #E2E8F0 !important;
        }
        .gs-title {
          text-decoration: none !important;
          color: #0F766E !important;
        }
        .gs-title b {
          color: #0F766E !important;
        }
        .gsc-url-top {
          color: #64748B !important; /* Slate 500 */
        }
        .gs-snippet {
          color: #334155 !important; /* Slate 700 */
        }
      `}</style>
    </div>
  );
};

export default GoogleSearch;

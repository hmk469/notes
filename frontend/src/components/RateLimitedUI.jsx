import React from "react";
import { ZapIcon } from "lucide-react";

const RateLimitedUI = () => {
  return (
    <div className="bg-black min-h-screen flex items-center justify-center px-4">
      <div className="bg-green-700 text-white rounded-xl shadow-xl p-6 flex items-center gap-4 w-full max-w-md">
        <ZapIcon className="w-6 h-6 text-yellow-300 flex-shrink-0" />
        <div>
          <h2 className="text-lg font-semibold">Rate Limit Reached</h2>
          <p className="text-sm">
            You've made too many requests in a short period. Please wait a
            moment.
          </p>
          <p className="text-sm mt-1">
            Try again in a few seconds for the best experience.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RateLimitedUI;

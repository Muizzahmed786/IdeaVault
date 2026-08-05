import React from 'react';

const IdeaCardSkeleton = () => {
  return (
    <div className="glass-panel rounded-2xl p-6 border border-slate-800/80 flex flex-col justify-between h-[280px] animate-pulse">
      <div>
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="h-5 w-20 bg-slate-800/80 rounded-full"></div>
          <div className="flex gap-2">
            <div className="h-5 w-16 bg-slate-800/80 rounded-full"></div>
            <div className="h-5 w-20 bg-slate-800/80 rounded-full"></div>
          </div>
        </div>

        {/* Title */}
        <div className="h-6 w-3/4 bg-slate-800/80 rounded-md mb-3"></div>

        {/* Description lines */}
        <div className="space-y-2 mb-4">
          <div className="h-3.5 w-full bg-slate-800/60 rounded"></div>
          <div className="h-3.5 w-5/6 bg-slate-800/60 rounded"></div>
          <div className="h-3.5 w-4/6 bg-slate-800/60 rounded"></div>
        </div>

        {/* Tags */}
        <div className="flex gap-2 mt-4">
          <div className="h-5 w-14 bg-slate-800/70 rounded-md"></div>
          <div className="h-5 w-16 bg-slate-800/70 rounded-md"></div>
          <div className="h-5 w-12 bg-slate-800/70 rounded-md"></div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-slate-800/60 flex items-center justify-between">
        <div className="h-3.5 w-24 bg-slate-800/60 rounded"></div>
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-slate-800/80 rounded-lg"></div>
          <div className="h-8 w-8 bg-slate-800/80 rounded-lg"></div>
          <div className="h-8 w-8 bg-slate-800/80 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
};

export default IdeaCardSkeleton;

import React from 'react';

const AnalyticsModule = ({ ideas = [], stats = {} }) => {
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  // Calculate Distribution by Category
  const categoryCounts = React.useMemo(() => {
    const counts = {};
    ideas.forEach((idea) => {
      const cat = idea.category || 'General';
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [ideas]);

  // Calculate Distribution by Status
  const statusCounts = React.useMemo(() => {
    const counts = { Draft: 0, 'In Progress': 0, Completed: 0, Archived: 0 };
    ideas.forEach((idea) => {
      const st = idea.status || 'Draft';
      counts[st] = (counts[st] || 0) + 1;
    });
    return counts;
  }, [ideas]);

  // Calculate Distribution by Priority
  const priorityCounts = React.useMemo(() => {
    const counts = { Low: 0, Medium: 0, High: 0 };
    ideas.forEach((idea) => {
      const pri = idea.priority || 'Medium';
      counts[pri] = (counts[pri] || 0) + 1;
    });
    return counts;
  }, [ideas]);

  return (
    <div className="w-full space-y-8 animate-fade-in">
      {/* Header */}
      <div className="brutalist-card-lg brutalist-card-white p-6">
        <span className="brutalist-badge brutalist-badge-blue mb-2 inline-block">Analytics Workspace</span>
        <h2 className="text-2xl sm:text-3xl font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-tight">
          Performance & Metrics
        </h2>
        <p className="text-xs sm:text-sm font-bold text-[#050505]/70 dark:text-[#F3F4F6]/70 mt-1">
          Detailed metrics, category distributions, and completion trends across your vault.
        </p>
      </div>

      {/* Metric Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="brutalist-card brutalist-card-yellow p-5">
          <span className="text-xs font-black uppercase tracking-wider text-[#050505]/80">Total Saved</span>
          <p className="text-3xl font-black text-[#050505] mt-1">{stats.total || 0}</p>
        </div>

        <div className="brutalist-card brutalist-card-blue p-5">
          <span className="text-xs font-black uppercase tracking-wider text-white/90">In Progress</span>
          <p className="text-3xl font-black text-white mt-1">{stats.inProgress || 0}</p>
        </div>

        <div className="brutalist-card brutalist-card-green p-5">
          <span className="text-xs font-black uppercase tracking-wider text-white/90">Completed</span>
          <p className="text-3xl font-black text-white mt-1">{stats.completed || 0}</p>
        </div>

        <div className="brutalist-card brutalist-card-red p-5">
          <span className="text-xs font-black uppercase tracking-wider text-white/90">High Priority</span>
          <p className="text-3xl font-black text-white mt-1">{stats.highPriority || 0}</p>
        </div>

        <div className="brutalist-card brutalist-card-white p-5 flex flex-col justify-between">
          <span className="text-xs font-black uppercase tracking-wider text-[#050505]/70 dark:text-[#F3F4F6]/70">Completion</span>
          <p className="text-3xl font-black text-[#00A86B] mt-1">{completionRate}%</p>
        </div>
      </div>

      {/* Distribution Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Category Breakdown Card */}
        <div className="brutalist-card brutalist-card-white p-6 space-y-4">
          <div className="flex items-center justify-between border-b-3 border-[#050505] pb-3">
            <h3 className="text-base font-black uppercase tracking-tight text-[#050505] dark:text-[#F3F4F6]">
              By Category
            </h3>
            <span className="brutalist-badge brutalist-badge-yellow">{Object.keys(categoryCounts).length} Categories</span>
          </div>

          <div className="space-y-3">
            {Object.keys(categoryCounts).length === 0 ? (
              <p className="text-xs font-bold opacity-75 py-4 text-center">No categories recorded yet</p>
            ) : (
              Object.entries(categoryCounts).map(([cat, count]) => {
                const percent = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                return (
                  <div key={cat} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-black">
                      <span className="uppercase">{cat}</span>
                      <span>{count} ({percent}%)</span>
                    </div>
                    <div className="w-full bg-[#FAF8F2] dark:bg-[#1F2436] h-3 border-2 border-[#050505] overflow-hidden">
                      <div
                        className="h-full bg-[#2878FF]"
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Status Distribution Card */}
        <div className="brutalist-card brutalist-card-white p-6 space-y-4">
          <div className="flex items-center justify-between border-b-3 border-[#050505] pb-3">
            <h3 className="text-base font-black uppercase tracking-tight text-[#050505] dark:text-[#F3F4F6]">
              By Status
            </h3>
            <span className="brutalist-badge brutalist-badge-green">Status Split</span>
          </div>

          <div className="space-y-3">
            {Object.entries(statusCounts).map(([st, count]) => {
              const percent = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
              const barColors = {
                Draft: 'bg-[#FFD43B]',
                'In Progress': 'bg-[#2878FF]',
                Completed: 'bg-[#00A86B]',
                Archived: 'bg-gray-400',
              };
              return (
                <div key={st} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-black">
                    <span className="uppercase">{st}</span>
                    <span>{count} ({percent}%)</span>
                  </div>
                  <div className="w-full bg-[#FAF8F2] dark:bg-[#1F2436] h-3 border-2 border-[#050505] overflow-hidden">
                    <div
                      className={`h-full ${barColors[st] || 'bg-[#2878FF]'}`}
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Priority Split Card */}
        <div className="brutalist-card brutalist-card-white p-6 space-y-4">
          <div className="flex items-center justify-between border-b-3 border-[#050505] pb-3">
            <h3 className="text-base font-black uppercase tracking-tight text-[#050505] dark:text-[#F3F4F6]">
              Priority Split
            </h3>
            <span className="brutalist-badge brutalist-badge-red">Urgency</span>
          </div>

          <div className="space-y-3">
            {Object.entries(priorityCounts).map(([pri, count]) => {
              const percent = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
              const barColors = {
                High: 'bg-[#FF5A4F]',
                Medium: 'bg-[#FFD43B]',
                Low: 'bg-[#00A86B]',
              };
              return (
                <div key={pri} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-black">
                    <span className="uppercase">{pri} Priority</span>
                    <span>{count} ({percent}%)</span>
                  </div>
                  <div className="w-full bg-[#FAF8F2] dark:bg-[#1F2436] h-3 border-2 border-[#050505] overflow-hidden">
                    <div
                      className={`h-full ${barColors[pri] || 'bg-[#2878FF]'}`}
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsModule;

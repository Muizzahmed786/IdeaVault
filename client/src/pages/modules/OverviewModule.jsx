import React from 'react';
import { useAuth } from '../../context/AuthContext';
import IdeaCard from '../../components/IdeaCard';

const OverviewModule = ({
  ideas = [],
  stats = {},
  onNavigate,
  onEditIdea,
  onDeleteIdea,
  onStatusChange,
  onScheduleReminder,
}) => {
  const { user } = useAuth();

  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
  const recentIdeas = ideas.slice(0, 3);

  return (
    <div className="w-full space-y-8 animate-fade-in">
      {/* Header Greeting */}
      <div className="brutalist-card-lg brutalist-card-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="brutalist-badge brutalist-badge-yellow mb-2 inline-block">Workspace Overview</span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-tight">
            Welcome back, {user?.name || 'Creator'}!
          </h2>
          <p className="text-xs sm:text-sm font-bold text-[#050505]/70 dark:text-[#F3F4F6]/70 mt-1">
            Here is your innovation pipeline at a glance.
          </p>
        </div>

        <button
          onClick={() => onNavigate('create')}
          className="brutalist-btn brutalist-btn-green px-5 py-3 text-white font-black text-sm uppercase tracking-wider flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <svg className="w-5 h-5 stroke-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
          </svg>
          <span>+ Create Idea</span>
        </button>
      </div>

      {/* Small Stats Module Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="brutalist-card brutalist-card-yellow p-4">
          <span className="text-[11px] font-black uppercase tracking-wider text-[#050505]/80">Total Ideas</span>
          <p className="text-2xl sm:text-3xl font-black text-[#050505] mt-1">{stats.total || 0}</p>
        </div>

        <div className="brutalist-card brutalist-card-blue p-4">
          <span className="text-[11px] font-black uppercase tracking-wider text-white/90">In Progress</span>
          <p className="text-2xl sm:text-3xl font-black text-white mt-1">{stats.inProgress || 0}</p>
        </div>

        <div className="brutalist-card brutalist-card-green p-4">
          <span className="text-[11px] font-black uppercase tracking-wider text-white/90">Completed</span>
          <p className="text-2xl sm:text-3xl font-black text-white mt-1">{stats.completed || 0}</p>
        </div>

        <div className="brutalist-card brutalist-card-white p-4 flex flex-col justify-between">
          <span className="text-[11px] font-black uppercase tracking-wider text-[#050505]/70 dark:text-[#F3F4F6]/70">Completion</span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-2xl sm:text-3xl font-black text-[#00A86B]">{completionRate}%</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Recent Ideas + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Ideas (2 Columns on lg) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-tight flex items-center gap-2">
              <span className="w-3 h-3 bg-[#FFD43B] border-2 border-[#050505]"></span>
              Recent Ideas
            </h3>
            <button
              onClick={() => onNavigate('ideas')}
              className="text-xs font-black text-[#2878FF] hover:underline uppercase flex items-center gap-1 cursor-pointer"
            >
              <span>View All Ideas</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>

          {recentIdeas.length === 0 ? (
            <div className="brutalist-card brutalist-card-white p-8 text-center space-y-3">
              <p className="text-sm font-black uppercase text-[#050505] dark:text-[#F3F4F6]">No ideas yet</p>
              <p className="text-xs font-semibold opacity-75">Start by recording your first concept!</p>
              <button
                onClick={() => onNavigate('create')}
                className="brutalist-btn brutalist-btn-green px-4 py-2 text-xs uppercase font-black"
              >
                + Create First Idea
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {recentIdeas.map((idea) => (
                <IdeaCard
                  key={idea._id}
                  idea={idea}
                  viewMode="list"
                  onEdit={onEditIdea}
                  onDelete={onDeleteIdea}
                  onStatusChange={onStatusChange}
                  onScheduleReminder={onScheduleReminder}
                  onTagClick={() => onNavigate('ideas')}
                />
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions & Navigation Module (1 Column on lg) */}
        <div className="space-y-6">
          <div className="brutalist-card brutalist-card-white p-6 space-y-4">
            <h3 className="text-base font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-tight border-b-3 border-[#050505] pb-2">
              Quick Actions
            </h3>

            <div className="space-y-3">
              <button
                onClick={() => onNavigate('create')}
                className="w-full brutalist-btn brutalist-btn-green py-3 text-white font-black text-xs uppercase tracking-wider flex items-center justify-between px-4"
              >
                <span>+ Create New Idea</span>
                <span className="text-base">→</span>
              </button>

              <button
                onClick={() => onNavigate('ideas')}
                className="w-full brutalist-btn brutalist-btn-yellow py-3 text-[#050505] font-black text-xs uppercase tracking-wider flex items-center justify-between px-4"
              >
                <span>Explore Idea Vault</span>
                <span className="text-base">→</span>
              </button>

              <button
                onClick={() => onNavigate('analytics')}
                className="w-full brutalist-btn brutalist-btn-blue py-3 text-white font-black text-xs uppercase tracking-wider flex items-center justify-between px-4"
              >
                <span>View Full Analytics</span>
                <span className="text-base">→</span>
              </button>

              <button
                onClick={() => onNavigate('settings')}
                className="w-full brutalist-btn brutalist-btn-white py-3 text-[#050505] dark:text-[#F3F4F6] font-black text-xs uppercase tracking-wider flex items-center justify-between px-4"
              >
                <span>Account & Settings</span>
                <span className="text-base">→</span>
              </button>
            </div>
          </div>

          {/* Quick Tip Box */}
          <div className="brutalist-card brutalist-card-yellow p-5 space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-black text-sm">💡 Pro Tip</span>
            </div>
            <p className="text-xs font-bold text-[#050505]/90 leading-relaxed">
              Organize concepts with custom tags and set reminders so your high-priority ideas stay on track!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewModule;

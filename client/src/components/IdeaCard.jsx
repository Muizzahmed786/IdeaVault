import React, { useState } from 'react';

const STATUS_OPTIONS = ['Draft', 'In Progress', 'Completed', 'Archived'];

const IdeaCard = ({
  idea,
  onEdit,
  onDelete,
  onTagClick,
  onStatusChange,
  onScheduleReminder,
  viewMode = 'grid',
}) => {
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);

  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'High':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse"></span>
            High
          </span>
        );
      case 'Medium':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            Medium
          </span>
        );
      case 'Low':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-500/10 text-slate-400 border border-slate-500/20">
            Low
          </span>
        );
      default:
        return null;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
            <svg className="w-3 h-3 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
            Completed
          </span>
        );
      case 'In Progress':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping"></span>
            In Progress
          </span>
        );
      case 'Archived':
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-500/10 text-zinc-400 border border-zinc-500/20">
            Archived
          </span>
        );
      case 'Draft':
      default:
        return (
          <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-700/40 text-slate-400 border border-slate-700/60">
            Draft
          </span>
        );
    }
  };

  const formattedDate = idea.createdAt
    ? new Date(idea.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  const handleStatusSelect = (newStatus) => {
    setShowStatusDropdown(false);
    if (newStatus !== idea.status && onStatusChange) {
      onStatusChange(idea, newStatus);
    }
  };

  if (viewMode === 'list') {
    return (
      <div className="glass-panel rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all duration-200 hover:border-indigo-500/30 hover:bg-slate-900/60 group relative">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-indigo-950/60 text-indigo-300 border border-indigo-500/20">
              {idea.category || 'General'}
            </span>
            {getPriorityBadge(idea.priority)}
            
            {/* Quick Status Dropdown in List view */}
            <div className="relative">
              <button
                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                className="cursor-pointer hover:opacity-80 transition-opacity"
                title="Click to quick-change status"
              >
                {getStatusBadge(idea.status)}
              </button>

              {showStatusDropdown && (
                <div className="absolute left-0 mt-1 z-30 w-36 py-1 bg-slate-900 border border-slate-700 rounded-xl shadow-xl backdrop-blur-md">
                  <div className="px-3 py-1 text-[10px] uppercase tracking-wider text-slate-500 font-bold border-b border-slate-800">
                    Change Status
                  </div>
                  {STATUS_OPTIONS.map((st) => (
                    <button
                      key={st}
                      onClick={() => handleStatusSelect(st)}
                      className={`w-full text-left px-3 py-1.5 text-xs transition-colors flex items-center justify-between ${
                        idea.status === st
                          ? 'text-indigo-400 font-semibold bg-indigo-500/10'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span>{st}</span>
                      {idea.status === st && (
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <h3 className="text-base font-bold text-slate-100 group-hover:text-indigo-300 transition-colors truncate">
            {idea.title}
          </h3>

          <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
            {idea.description}
          </p>

          {idea.tags && idea.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-2">
              {idea.tags.map((tag, idx) => (
                <button
                  key={idx}
                  onClick={() => onTagClick && onTagClick(tag)}
                  className="text-[10px] font-medium text-slate-400 hover:text-indigo-300 bg-slate-900/60 px-2 py-0.5 rounded border border-slate-800 hover:border-indigo-500/30 transition-colors"
                >
                  #{tag}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 border-t sm:border-t-0 pt-2 sm:pt-0 border-slate-800/60 text-xs text-slate-500">
          <span className="whitespace-nowrap">{formattedDate}</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onScheduleReminder && onScheduleReminder(idea)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-colors"
              title="Schedule Reminder"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </button>
            <button
              onClick={() => onEdit(idea)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition-colors"
              title="Edit Idea"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
            <button
              onClick={() => onDelete(idea)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
              title="Delete Idea"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:border-indigo-500/30 hover:shadow-indigo-500/10 hover:-translate-y-1 relative group">
      <div>
        {/* Header: Category & Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-md bg-indigo-950/60 text-indigo-300 border border-indigo-500/20">
            {idea.category || 'General'}
          </span>
          <div className="flex items-center gap-1.5 relative">
            {getPriorityBadge(idea.priority)}

            {/* Quick Status Dropdown in Grid view */}
            <div className="relative">
              <button
                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                className="cursor-pointer hover:opacity-80 transition-opacity"
                title="Click to quick-change status"
              >
                {getStatusBadge(idea.status)}
              </button>

              {showStatusDropdown && (
                <div className="absolute right-0 mt-1 z-30 w-36 py-1 bg-slate-900 border border-slate-700 rounded-xl shadow-xl backdrop-blur-md">
                  <div className="px-3 py-1 text-[10px] uppercase tracking-wider text-slate-500 font-bold border-b border-slate-800">
                    Change Status
                  </div>
                  {STATUS_OPTIONS.map((st) => (
                    <button
                      key={st}
                      onClick={() => handleStatusSelect(st)}
                      className={`w-full text-left px-3 py-1.5 text-xs transition-colors flex items-center justify-between ${
                        idea.status === st
                          ? 'text-indigo-400 font-semibold bg-indigo-500/10'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span>{st}</span>
                      {idea.status === st && (
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-100 group-hover:text-indigo-300 transition-colors line-clamp-2 mb-2">
          {idea.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-400 line-clamp-4 leading-relaxed mb-4 whitespace-pre-line">
          {idea.description}
        </p>
      </div>

      <div>
        {/* Tags */}
        {idea.tags && idea.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {idea.tags.map((tag, idx) => (
              <button
                key={idx}
                onClick={() => onTagClick && onTagClick(tag)}
                className="text-[11px] font-medium text-slate-400 hover:text-indigo-300 bg-slate-900/60 px-2 py-0.5 rounded-md border border-slate-800 hover:border-indigo-500/30 transition-colors cursor-pointer"
              >
                #{tag}
              </button>
            ))}
          </div>
        )}

        {/* Footer: Date & Actions */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs text-slate-500">
          <span>{formattedDate}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onScheduleReminder && onScheduleReminder(idea)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-slate-800 transition-colors"
              title="Schedule Reminder"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </button>
            <button
              onClick={() => onEdit(idea)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-800 transition-colors"
              title="Edit Idea"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>

            <button
              onClick={() => onDelete(idea)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
              title="Delete Idea"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IdeaCard;

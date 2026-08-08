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
          <span className="brutalist-badge brutalist-badge-red flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-white animate-pulse"></span>
            High
          </span>
        );
      case 'Medium':
        return (
          <span className="brutalist-badge brutalist-badge-yellow">
            Medium
          </span>
        );
      case 'Low':
        return (
          <span className="brutalist-badge brutalist-badge-green">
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
          <span className="brutalist-badge brutalist-badge-green flex items-center gap-1">
            <svg className="w-3 h-3 stroke-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
            Completed
          </span>
        );
      case 'In Progress':
        return (
          <span className="brutalist-badge brutalist-badge-blue flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-white animate-ping"></span>
            In Progress
          </span>
        );
      case 'Archived':
        return (
          <span className="brutalist-badge brutalist-badge-white">
            Archived
          </span>
        );
      case 'Draft':
      default:
        return (
          <span className="brutalist-badge brutalist-badge-yellow">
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
      <div className="brutalist-card brutalist-card-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative group">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="brutalist-badge brutalist-badge-yellow">
              {idea.category || 'General'}
            </span>
            {getPriorityBadge(idea.priority)}
            
            {/* Quick Status Dropdown in List view */}
            <div className="relative">
              <button
                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                className="cursor-pointer hover:opacity-90 transition-opacity"
                title="Click to quick-change status"
              >
                {getStatusBadge(idea.status)}
              </button>

              {showStatusDropdown && (
                <div className="absolute left-0 mt-1 z-30 w-40 bg-white dark:bg-[#161925] border-3 border-[#050505] shadow-[4px_4px_0_#050505] py-1">
                  <div className="px-3 py-1 text-[10px] uppercase font-black tracking-wider text-[#050505]/60 dark:text-[#F3F4F6]/60 border-b-2 border-[#050505]">
                    Change Status
                  </div>
                  {STATUS_OPTIONS.map((st) => (
                    <button
                      key={st}
                      onClick={() => handleStatusSelect(st)}
                      className={`w-full text-left px-3 py-1.5 text-xs font-black transition-colors flex items-center justify-between uppercase ${
                        idea.status === st
                          ? 'text-[#050505] bg-[#FFD43B]'
                          : 'text-[#050505] dark:text-[#F3F4F6] hover:bg-[#FAF8F2] dark:hover:bg-[#1F2436]'
                      }`}
                    >
                      <span>{st}</span>
                      {idea.status === st && (
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <h3 className="text-base font-black text-[#050505] dark:text-[#F3F4F6] truncate uppercase mt-1">
            {idea.title}
          </h3>

          <p className="text-xs font-semibold text-[#050505]/70 dark:text-[#F3F4F6]/75 line-clamp-1 mt-0.5">
            {idea.description}
          </p>

          {idea.tags && idea.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {idea.tags.map((tag, idx) => (
                <button
                  key={idx}
                  onClick={() => onTagClick && onTagClick(tag)}
                  className="text-[10px] font-black text-[#050505] dark:text-[#F3F4F6] bg-[#FAF8F2] dark:bg-[#1F2436] hover:bg-[#FFD43B] dark:hover:bg-[#FFD43B] dark:hover:text-[#050505] px-2 py-0.5 border-2 border-[#050505] shadow-[1px_1px_0_#050505] transition-colors cursor-pointer"
                >
                  #{tag}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 border-t-2 sm:border-t-0 pt-2 sm:pt-0 border-[#050505] text-xs font-extrabold text-[#050505] dark:text-[#F3F4F6]">
          <span className="whitespace-nowrap font-mono">{formattedDate}</span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onScheduleReminder && onScheduleReminder(idea)}
              className="p-1.5 bg-[#FFD43B] border-2 border-[#050505] shadow-[2px_2px_0_#050505] text-[#050505] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_#050505] transition-all cursor-pointer"
              title="Schedule Reminder"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </button>
            <button
              onClick={() => onEdit(idea)}
              className="p-1.5 bg-[#2878FF] border-2 border-[#050505] shadow-[2px_2px_0_#050505] text-white hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_#050505] transition-all cursor-pointer"
              title="Edit Idea"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
            <button
              onClick={() => onDelete(idea)}
              className="p-1.5 bg-[#FF5A4F] border-2 border-[#050505] shadow-[2px_2px_0_#050505] text-white hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_#050505] transition-all cursor-pointer"
              title="Delete Idea"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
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
    <div className="brutalist-card brutalist-card-white p-5 flex flex-col justify-between hover:translate-x-0.5 hover:translate-y-0.5 transition-all relative group">
      <div>
        {/* Header: Category & Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="brutalist-badge brutalist-badge-yellow">
            {idea.category || 'General'}
          </span>
          <div className="flex items-center gap-1.5 relative">
            {getPriorityBadge(idea.priority)}

            {/* Quick Status Dropdown in Grid view */}
            <div className="relative">
              <button
                onClick={() => setShowStatusDropdown(!showStatusDropdown)}
                className="cursor-pointer hover:opacity-90 transition-opacity"
                title="Click to quick-change status"
              >
                {getStatusBadge(idea.status)}
              </button>

              {showStatusDropdown && (
                <div className="absolute right-0 mt-1 z-30 w-40 bg-white dark:bg-[#161925] border-3 border-[#050505] shadow-[4px_4px_0_#050505] py-1">
                  <div className="px-3 py-1 text-[10px] uppercase font-black tracking-wider text-[#050505]/60 dark:text-[#F3F4F6]/60 border-b-2 border-[#050505]">
                    Change Status
                  </div>
                  {STATUS_OPTIONS.map((st) => (
                    <button
                      key={st}
                      onClick={() => handleStatusSelect(st)}
                      className={`w-full text-left px-3 py-1.5 text-xs font-black transition-colors flex items-center justify-between uppercase ${
                        idea.status === st
                          ? 'text-[#050505] bg-[#FFD43B]'
                          : 'text-[#050505] dark:text-[#F3F4F6] hover:bg-[#FAF8F2] dark:hover:bg-[#1F2436]'
                      }`}
                    >
                      <span>{st}</span>
                      {idea.status === st && (
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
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
        <h3 className="text-lg font-black text-[#050505] dark:text-[#F3F4F6] line-clamp-2 mb-2 uppercase">
          {idea.title}
        </h3>

        {/* Description */}
        <p className="text-xs font-semibold text-[#050505]/75 dark:text-[#F3F4F6]/75 line-clamp-4 leading-relaxed mb-4 whitespace-pre-line">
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
                className="text-[10px] font-black text-[#050505] dark:text-[#F3F4F6] bg-[#FAF8F2] dark:bg-[#1F2436] hover:bg-[#FFD43B] dark:hover:bg-[#FFD43B] dark:hover:text-[#050505] px-2 py-0.5 border-2 border-[#050505] shadow-[1px_1px_0_#050505] transition-colors cursor-pointer"
              >
                #{tag}
              </button>
            ))}
          </div>
        )}

        {/* Footer: Date & Actions */}
        <div className="flex items-center justify-between pt-3 border-t-2 border-[#050505] text-xs font-extrabold text-[#050505] dark:text-[#F3F4F6]">
          <span className="font-mono text-[11px]">{formattedDate}</span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onScheduleReminder && onScheduleReminder(idea)}
              className="p-1.5 bg-[#FFD43B] border-2 border-[#050505] shadow-[2px_2px_0_#050505] text-[#050505] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_#050505] transition-all cursor-pointer"
              title="Schedule Reminder"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
            </button>
            <button
              onClick={() => onEdit(idea)}
              className="p-1.5 bg-[#2878FF] border-2 border-[#050505] shadow-[2px_2px_0_#050505] text-white hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_#050505] transition-all cursor-pointer"
              title="Edit Idea"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
            <button
              onClick={() => onDelete(idea)}
              className="p-1.5 bg-[#FF5A4F] border-2 border-[#050505] shadow-[2px_2px_0_#050505] text-white hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[1px_1px_0_#050505] transition-all cursor-pointer"
              title="Delete Idea"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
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

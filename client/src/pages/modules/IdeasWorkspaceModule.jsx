import React, { useState } from 'react';
import IdeaCard from '../../components/IdeaCard';

const CATEGORY_OPTIONS = ['All', 'General', 'Work', 'Personal', 'Side Project', 'Business', 'Tech'];
const PRIORITY_OPTIONS = ['All', 'Low', 'Medium', 'High'];
const STATUS_OPTIONS = ['All', 'Draft', 'In Progress', 'Completed', 'Archived'];

const IdeasWorkspaceModule = ({
  ideas = [],
  loading = false,
  error = '',
  search,
  setSearch,
  category,
  setCategory,
  priority,
  setPriority,
  status,
  setStatus,
  activeTag,
  setActiveTag,
  sort,
  setSort,
  onNavigate,
  onEditIdea,
  onDeleteIdea,
  onStatusChange,
  onScheduleReminder,
  onRetry,
}) => {
  const [viewMode, setViewMode] = useState('grid');

  // Collect unique tags across loaded ideas
  const availableTags = React.useMemo(() => {
    const tagSet = new Set();
    ideas.forEach((idea) => {
      if (idea.tags && Array.isArray(idea.tags)) {
        idea.tags.forEach((t) => tagSet.add(t));
      }
    });
    return Array.from(tagSet);
  }, [ideas]);

  const resetAllFilters = () => {
    setSearch('');
    setCategory('All');
    setPriority('All');
    setStatus('All');
    setActiveTag('');
    setSort('newest');
  };

  const isFiltered = search || category !== 'All' || priority !== 'All' || status !== 'All' || activeTag;

  return (
    <div className="w-full space-y-6 animate-fade-in">
      {/* Module Title Header */}
      <div className="brutalist-card-lg brutalist-card-white p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="brutalist-badge brutalist-badge-yellow mb-2 inline-block">Management Workspace</span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-tight">
            Idea Vault
          </h2>
          <p className="text-xs sm:text-sm font-bold text-[#050505]/70 dark:text-[#F3F4F6]/70 mt-1">
            Search, filter, and organize your ideas efficiently.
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

      {/* Control Bar: Search & Filter Workspace */}
      <div className="brutalist-card-lg brutalist-card-white p-6 space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <svg
              className="w-5 h-5 text-[#050505] dark:text-[#F3F4F6] absolute left-3.5 top-1/2 -translate-y-1/2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ideas by title, description, or tags..."
              className="brutalist-input w-full pl-10 pr-8 py-2.5 text-sm"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase hover:underline"
              >
                &times;
              </button>
            )}
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-[#FAF8F2] dark:bg-[#1F2436] p-1 border-3 border-[#050505] shrink-0">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 font-black text-xs uppercase transition-all ${
                  viewMode === 'grid'
                    ? 'bg-[#2878FF] text-white border-2 border-[#050505] shadow-[2px_2px_0_#050505]'
                    : 'text-[#050505] dark:text-[#F3F4F6] hover:bg-white dark:hover:bg-[#282F45]'
                }`}
                title="Grid View"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 font-black text-xs uppercase transition-all ${
                  viewMode === 'list'
                    ? 'bg-[#2878FF] text-white border-2 border-[#050505] shadow-[2px_2px_0_#050505]'
                    : 'text-[#050505] dark:text-[#F3F4F6] hover:bg-white dark:hover:bg-[#282F45]'
                }`}
                title="Compact List View"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Dropdowns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t-3 border-[#050505]">
          <div>
            <label className="block text-[11px] font-black text-[#050505] dark:text-[#F3F4F6] mb-1 uppercase tracking-wider">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="brutalist-input w-full px-3 py-2 text-xs font-black"
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat} className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-black text-[#050505] dark:text-[#F3F4F6] mb-1 uppercase tracking-wider">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="brutalist-input w-full px-3 py-2 text-xs font-black"
            >
              {PRIORITY_OPTIONS.map((pri) => (
                <option key={pri} value={pri} className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">
                  {pri}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-black text-[#050505] dark:text-[#F3F4F6] mb-1 uppercase tracking-wider">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="brutalist-input w-full px-3 py-2 text-xs font-black"
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st} className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-black text-[#050505] dark:text-[#F3F4F6] mb-1 uppercase tracking-wider">
              Sort By
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="brutalist-input w-full px-3 py-2 text-xs font-black"
            >
              <option value="newest" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Newest First</option>
              <option value="oldest" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Oldest First</option>
              <option value="priority_desc" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Priority (High to Low)</option>
              <option value="priority_asc" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Priority (Low to High)</option>
              <option value="title_asc" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Title (A-Z)</option>
              <option value="title_desc" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Title (Z-A)</option>
            </select>
          </div>
        </div>

        {/* Dynamic Tag Filter Cloud */}
        {(availableTags.length > 0 || activeTag) && (
          <div className="pt-3 border-t-3 border-[#050505] flex items-center gap-2 flex-wrap text-xs">
            <span className="text-[#050505] dark:text-[#F3F4F6] font-black uppercase">Filter by Tag:</span>
            {activeTag && (
              <button
                onClick={() => setActiveTag('')}
                className="brutalist-btn brutalist-btn-blue px-2.5 py-1 text-xs font-black flex items-center gap-1.5 uppercase"
              >
                <span>#{activeTag}</span>
                <span className="text-white font-black">&times;</span>
              </button>
            )}
            {availableTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveTag(activeTag === tag ? '' : tag)}
                className={`px-2.5 py-1 text-xs font-black border-2 border-[#050505] transition-all uppercase cursor-pointer ${
                  activeTag === tag
                    ? 'hidden'
                    : 'bg-white dark:bg-[#1F2436] text-[#050505] dark:text-[#F3F4F6] hover:bg-[#FFD43B] dark:hover:bg-[#FFD43B] dark:hover:text-[#050505] shadow-[2px_2px_0_#050505]'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Ideas Content Area */}
      {loading ? (
        <div className="min-h-[40vh] flex flex-col items-center justify-center gap-3">
          <div className="brutalist-card brutalist-card-white p-8 flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-[#050505] border-t-[#00A86B] rounded-full animate-spin"></div>
            <p className="text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase">Fetching ideas from IdeaVault...</p>
          </div>
        </div>
      ) : error ? (
        <div className="brutalist-card-lg brutalist-card-red p-8 text-center space-y-3">
          <p className="font-black text-base uppercase text-white">{error}</p>
          <button
            onClick={onRetry}
            className="brutalist-btn brutalist-btn-white px-4 py-2 text-xs font-black uppercase"
          >
            Retry
          </button>
        </div>
      ) : ideas.length === 0 ? (
        <div className="brutalist-card-lg brutalist-card-white p-12 text-center space-y-4">
          <div className="w-16 h-16 bg-[#FFD43B] border-3 border-[#050505] shadow-[4px_4px_0_#050505] text-[#050505] mx-auto flex items-center justify-center font-black text-2xl">
            💡
          </div>
          <div className="max-w-sm mx-auto space-y-1">
            <h3 className="text-xl font-black text-[#050505] dark:text-[#F3F4F6] uppercase">No ideas found</h3>
            <p className="text-xs font-bold text-[#050505]/80 dark:text-[#F3F4F6]/80">
              {isFiltered
                ? 'No ideas match your current search or filter criteria. Try resetting filters.'
                : 'Your vault is currently empty. Start by creating your first idea!'}
            </p>
          </div>
          {isFiltered ? (
            <button
              onClick={resetAllFilters}
              className="brutalist-btn brutalist-btn-yellow px-5 py-2.5 text-xs font-black uppercase"
            >
              Reset All Filters
            </button>
          ) : (
            <button
              onClick={() => onNavigate('create')}
              className="brutalist-btn brutalist-btn-green px-6 py-3 text-white font-black text-sm uppercase tracking-wider"
            >
              + Create First Idea
            </button>
          )}
        </div>
      ) : (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'space-y-4'
          }
        >
          {ideas.map((idea) => (
            <IdeaCard
              key={idea._id}
              idea={idea}
              onEdit={onEditIdea}
              onDelete={onDeleteIdea}
              onTagClick={(tag) => setActiveTag(tag)}
              onStatusChange={onStatusChange}
              onScheduleReminder={onScheduleReminder}
              viewMode={viewMode}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default IdeasWorkspaceModule;

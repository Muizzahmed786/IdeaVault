import React, { useState, useEffect, useCallback } from 'react';
import { getIdeasApi, updateIdeaApi, deleteIdeaApi } from '../services/ideaService';
import IdeaCard from '../components/IdeaCard';
import IdeaFormModal from '../components/IdeaFormModal';
import ReminderModal from '../components/ReminderModal';

const CATEGORY_OPTIONS = ['All', 'General', 'Work', 'Personal', 'Side Project', 'Business', 'Tech'];
const PRIORITY_OPTIONS = ['All', 'Low', 'Medium', 'High'];
const STATUS_OPTIONS = ['All', 'Draft', 'In Progress', 'Completed', 'Archived'];

const IdeasDashboard = () => {
  const [ideas, setIdeas] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    draft: 0,
    inProgress: 0,
    completed: 0,
    archived: 0,
    highPriority: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Search & Filter state
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [priority, setPriority] = useState('All');
  const [status, setStatus] = useState('All');
  const [activeTag, setActiveTag] = useState('');
  const [sort, setSort] = useState('newest');

  // Layout View Mode (grid vs list)
  const [viewMode, setViewMode] = useState('grid');

  // Modal & Edit state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingIdea, setEditingIdea] = useState(null);

  // Reminder Modal state
  const [reminderIdea, setReminderIdea] = useState(null);
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);

  // Delete Confirm Modal state
  const [deletingIdea, setDeletingIdea] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  // Toast notification state
  const [toast, setToast] = useState({ message: '', type: '' });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast({ message: '', type: '' });
    }, 4000);
  };

  const fetchIdeas = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const params = {
        search: search.trim(),
        category,
        priority,
        status,
        tag: activeTag,
        sort,
      };

      const data = await getIdeasApi(params);
      setIdeas(data.ideas || []);
      if (data.stats) {
        setStats(data.stats);
      }
    } catch (err) {
      console.error('Fetch Ideas Error:', err);
      setError(err.message || 'Failed to load ideas');
    } finally {
      setLoading(false);
    }
  }, [search, category, priority, status, activeTag, sort]);

  useEffect(() => {
    fetchIdeas();
  }, [fetchIdeas]);

  // Collect unique tags across loaded ideas for Quick Tag Cloud
  const availableTags = React.useMemo(() => {
    const tagSet = new Set();
    ideas.forEach((idea) => {
      if (idea.tags && Array.isArray(idea.tags)) {
        idea.tags.forEach((t) => tagSet.add(t));
      }
    });
    return Array.from(tagSet);
  }, [ideas]);

  const handleOpenCreateModal = () => {
    setEditingIdea(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (idea) => {
    setEditingIdea(idea);
    setIsModalOpen(true);
  };

  const handleFormSuccess = (message) => {
    showToast(message, 'success');
    fetchIdeas();
  };

  const handleDeleteClick = (idea) => {
    setDeletingIdea(idea);
  };

  const confirmDeleteIdea = async () => {
    if (!deletingIdea) return;
    try {
      setDeleteLoading(true);
      await deleteIdeaApi(deletingIdea._id);
      showToast('Idea deleted successfully', 'success');
      setDeletingIdea(null);
      fetchIdeas();
    } catch (err) {
      showToast(err.message || 'Failed to delete idea', 'error');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleQuickStatusChange = async (idea, newStatus) => {
    try {
      await updateIdeaApi(idea._id, { status: newStatus });
      showToast(`Status updated to ${newStatus}`, 'success');
      fetchIdeas();
    } catch (err) {
      showToast(err.message || 'Failed to update status', 'error');
    }
  };

  const handleTagClick = (tag) => {
    if (activeTag === tag) {
      setActiveTag('');
    } else {
      setActiveTag(tag);
    }
  };

  const resetAllFilters = () => {
    setSearch('');
    setCategory('All');
    setPriority('All');
    setStatus('All');
    setActiveTag('');
    setSort('newest');
  };

  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="w-full space-y-8 animate-fadeIn">
      {/* Toast Notification */}
      {toast.message && (
        <div
          className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-2xl border backdrop-blur-md flex items-center gap-3 transition-all ${
            toast.type === 'error'
              ? 'bg-rose-950/90 border-rose-500/30 text-rose-200'
              : 'bg-emerald-950/90 border-emerald-500/30 text-emerald-200'
          }`}
        >
          {toast.type === 'error' ? (
            <svg className="w-5 h-5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          )}
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}

      {/* Dashboard Stats Overview Header */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Total Ideas */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Total Ideas</span>
            <div className="w-8 h-8 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M96 12L9 12" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-100">{stats.total}</p>
        </div>

        {/* In Progress */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">In Progress</span>
            <div className="w-8 h-8 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-100">{stats.inProgress}</p>
        </div>

        {/* Completed */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Completed</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-100">{stats.completed}</p>
        </div>

        {/* High Priority */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800/80">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">High Priority</span>
            <div className="w-8 h-8 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-extrabold text-slate-100">{stats.highPriority}</p>
        </div>

        {/* Completion Progress Metric Card */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800/80 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Completion Rate</span>
            <span className="text-sm font-bold text-emerald-400">{completionRate}%</span>
          </div>
          <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden mt-3">
            <div
              className="h-full gradient-btn transition-all duration-500 rounded-full"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Control Bar: Search, Filters, View Modes, Create Button */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800/80 space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1">
            <svg
              className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search ideas by title, description, or tags..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 placeholder:text-slate-500 transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs"
              >
                Clear
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* View Mode Toggle Switcher */}
            <div className="flex items-center bg-slate-900/90 p-1 rounded-xl border border-slate-800 shrink-0">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  viewMode === 'grid'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Grid View"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                  viewMode === 'list'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Compact List View"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

            {/* "+ Create Idea" Button */}
            <button
              onClick={handleOpenCreateModal}
              className="gradient-btn px-5 py-2.5 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Create Idea</span>
            </button>
          </div>
        </div>

        {/* Filter & Sort Selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-800/60">
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-indigo-500"
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat} className="bg-slate-900 text-slate-200">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-indigo-500"
            >
              {PRIORITY_OPTIONS.map((pri) => (
                <option key={pri} value={pri} className="bg-slate-900 text-slate-200">
                  {pri}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-indigo-500"
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st} className="bg-slate-900 text-slate-200">
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-1 uppercase tracking-wider">
              Sort By
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-200 text-xs focus:outline-none focus:border-indigo-500"
            >
              <option value="newest" className="bg-slate-900 text-slate-200">Newest First</option>
              <option value="oldest" className="bg-slate-900 text-slate-200">Oldest First</option>
              <option value="priority_desc" className="bg-slate-900 text-slate-200">Priority (High to Low)</option>
              <option value="priority_asc" className="bg-slate-900 text-slate-200">Priority (Low to High)</option>
              <option value="title_asc" className="bg-slate-900 text-slate-200">Title (A-Z)</option>
              <option value="title_desc" className="bg-slate-900 text-slate-200">Title (Z-A)</option>
            </select>
          </div>
        </div>

        {/* Dynamic Tag Filter Cloud */}
        {(availableTags.length > 0 || activeTag) && (
          <div className="pt-2 border-t border-slate-800/60 flex items-center gap-2 flex-wrap text-xs">
            <span className="text-slate-400 font-medium">Filter by Tag:</span>
            {activeTag && (
              <button
                onClick={() => setActiveTag('')}
                className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-indigo-500/20"
              >
                <span>#{activeTag}</span>
                <span className="text-indigo-200 hover:text-white font-bold">&times;</span>
              </button>
            )}
            {availableTags.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                  activeTag === tag
                    ? 'hidden'
                    : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-indigo-500/40 hover:text-indigo-300'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Idea Content List / Grid / Loading / Empty State */}
      {loading ? (
        <div className="min-h-[40vh] flex flex-col items-center justify-center gap-3">
          <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
          <p className="text-xs text-slate-400 font-medium">Fetching ideas from IdeaVault...</p>
        </div>
      ) : error ? (
        <div className="glass-panel p-8 rounded-2xl border border-rose-500/30 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 mx-auto flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <p className="text-slate-300 font-medium text-sm">{error}</p>
          <button
            onClick={fetchIdeas}
            className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold hover:bg-slate-700 transition-colors"
          >
            Retry
          </button>
        </div>
      ) : ideas.length === 0 ? (
        <div className="glass-panel p-12 rounded-2xl border border-slate-800 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mx-auto flex items-center justify-center">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div className="max-w-sm mx-auto">
            <h3 className="text-lg font-bold text-slate-200">No ideas found</h3>
            <p className="text-xs text-slate-400 mt-1">
              {search || category !== 'All' || priority !== 'All' || status !== 'All' || activeTag
                ? 'No ideas match your current search or filter criteria. Try resetting filters.'
                : 'Your vault is currently empty. Start by creating your first brilliant idea!'}
            </p>
          </div>
          {search || category !== 'All' || priority !== 'All' || status !== 'All' || activeTag ? (
            <button
              onClick={resetAllFilters}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold transition-colors"
            >
              Reset All Filters
            </button>
          ) : (
            <button
              onClick={handleOpenCreateModal}
              className="gradient-btn px-5 py-2.5 rounded-xl text-white font-semibold text-sm shadow-lg shadow-indigo-500/20"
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
              : 'space-y-3'
          }
        >
          {ideas.map((idea) => (
            <IdeaCard
              key={idea._id}
              idea={idea}
              onEdit={handleOpenEditModal}
              onDelete={handleDeleteClick}
              onTagClick={handleTagClick}
              onStatusChange={handleQuickStatusChange}
              onScheduleReminder={(ideaToRemind) => {
                setReminderIdea(ideaToRemind);
                setIsReminderModalOpen(true);
              }}
              viewMode={viewMode}
            />
          ))}
        </div>
      )}

      {/* Create / Edit Form Modal */}
      <IdeaFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleFormSuccess}
        initialData={editingIdea}
      />

      {/* Schedule Reminder Modal */}
      <ReminderModal
        isOpen={isReminderModalOpen}
        onClose={() => setIsReminderModalOpen(false)}
        idea={reminderIdea}
        onSuccess={(msg) => showToast(msg, 'success')}
      />

      {/* Delete Confirmation Modal */}
      {deletingIdea && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="glass-panel w-full max-w-md rounded-2xl p-6 border border-slate-700 space-y-4">
            <div className="flex items-center gap-3 text-rose-400">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-100">Delete Idea?</h3>
                <p className="text-xs text-slate-400">This action cannot be undone.</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 bg-slate-900/60 p-3 rounded-xl border border-slate-800 font-medium">
              "{deletingIdea.title}"
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeletingIdea(null)}
                disabled={deleteLoading}
                className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-xs font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteIdea}
                disabled={deleteLoading}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-lg shadow-rose-600/20 disabled:opacity-50 flex items-center gap-2 transition-colors"
              >
                {deleteLoading ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                    <span>Deleting...</span>
                  </>
                ) : (
                  <span>Delete</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default IdeasDashboard;

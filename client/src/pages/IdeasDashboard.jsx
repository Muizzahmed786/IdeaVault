import React, { useState, useEffect, useCallback } from 'react';
import { getIdeasApi, updateIdeaApi, deleteIdeaApi } from '../services/ideaService';
import IdeaCard from '../components/IdeaCard';
import IdeaFormModal from '../components/IdeaFormModal';
import ReminderModal from '../components/ReminderModal';
import ConfirmationModal from '../components/ConfirmationModal';
import IdeaCardSkeleton from '../components/IdeaCardSkeleton';
import EmptyState from '../components/EmptyState';
import { useToast } from '../context/ToastContext';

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

  // Toast Context
  const { showToast } = useToast();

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
      showToast(err.message || 'Failed to load ideas', 'error');
    } finally {
      setLoading(false);
    }
  }, [search, category, priority, status, activeTag, sort, showToast]);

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
  const isFiltered = search || category !== 'All' || priority !== 'All' || status !== 'All' || activeTag;

  return (
    <div className="w-full space-y-8">
      {/* Toast Notification */}
      {toast.message && (
        <div
          className={`fixed bottom-6 right-6 z-50 p-4 brutalist-card flex items-center gap-3 font-black text-xs uppercase shadow-[4px_4px_0_#050505] ${toast.type === 'error'
              ? 'bg-[#FF5A4F] text-white'
              : 'bg-[#00A86B] text-white'
            }`}
        >
          {toast.type === 'error' ? (
            <svg className="w-5 h-5 stroke-white shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg className="w-5 h-5 stroke-white shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Dashboard Stats Overview Header */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Ideas */}
        <div className="brutalist-card brutalist-card-yellow p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-[#050505]/80">Total Ideas</span>
            <div className="w-8 h-8 bg-white border-2 border-[#050505] shadow-[2px_2px_0_#050505] text-[#050505] flex items-center justify-center font-black">
              #
            </div>
          </div>
          <p className="text-3xl font-black text-[#050505]">{stats.total}</p>
        </div>

        {/* In Progress */}
        <div className="brutalist-card brutalist-card-blue p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-white/90">In Progress</span>
            <div className="w-8 h-8 bg-[#050505] border-2 border-white shadow-[2px_2px_0_#ffffff] text-white flex items-center justify-center font-black">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-black text-white">{stats.inProgress}</p>
        </div>

        {/* Completed */}
        <div className="brutalist-card brutalist-card-green p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-white/90">Completed</span>
            <div className="w-8 h-8 bg-[#050505] border-2 border-white shadow-[2px_2px_0_#ffffff] text-white flex items-center justify-center font-black">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <p className="text-3xl font-black text-white">{stats.completed}</p>
        </div>

        {/* High Priority */}
        <div className="brutalist-card brutalist-card-red p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-white/90">High Priority</span>
            <div className="w-8 h-8 bg-[#050505] border-2 border-white shadow-[2px_2px_0_#ffffff] text-white flex items-center justify-center font-black">
              !
            </div>
          </div>
          <p className="text-3xl font-black text-white">{stats.highPriority}</p>
        </div>

        {/* Completion Progress Metric Card */}
        <div className="brutalist-card brutalist-card-white p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-[#050505]/70">Completion</span>
            <span className="text-base font-black text-[#00A86B]">{completionRate}%</span>
          </div>
          <div className="w-full bg-[#FAF8F2] h-4 border-2 border-[#050505] overflow-hidden mt-3">
            <div
              className="h-full bg-[#00A86B] transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Control Bar: Search, Filters, View Modes, Create Button */}
      <div className="brutalist-card-lg brutalist-card-white p-6 space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1">
            <svg
              className="w-5 h-5 text-[#050505] absolute left-3.5 top-1/2 -translate-y-1/2"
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
              className="brutalist-input w-full pl-10 pr-4 py-2.5 text-sm"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-black text-[#050505] uppercase hover:underline"
              >
                &times;
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* View Mode Toggle Switcher */}
            <div className="flex items-center bg-[#FAF8F2] p-1 border-3 border-[#050505] shrink-0">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 font-black text-xs uppercase transition-all ${viewMode === 'grid'
                    ? 'bg-[#2878FF] text-white border-2 border-[#050505] shadow-[2px_2px_0_#050505]'
                    : 'text-[#050505] hover:bg-white'
                  }`}
                title="Grid View"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 font-black text-xs uppercase transition-all ${viewMode === 'list'
                    ? 'bg-[#2878FF] text-white border-2 border-[#050505] shadow-[2px_2px_0_#050505]'
                    : 'text-[#050505] hover:bg-white'
                  }`}
                title="Compact List View"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

            {/* "+ Create Idea" Button */}
            <button
              onClick={handleOpenCreateModal}
              className="brutalist-btn brutalist-btn-green px-5 py-2.5 text-white font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <svg className="w-5 h-5 stroke-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4" />
              </svg>
              <span>Create Idea</span>
            </button>
          </div>
        </div>

        {/* Filter & Sort Selectors */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t-3 border-[#050505]">
          <div>
            <label className="block text-[11px] font-black text-[#050505] mb-1 uppercase tracking-wider">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="brutalist-input w-full px-3 py-2 text-xs font-black"
            >
              {CATEGORY_OPTIONS.map((cat) => (
                <option key={cat} value={cat} className="bg-white text-[#050505]">
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-black text-[#050505] mb-1 uppercase tracking-wider">
              Priority
            </label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="brutalist-input w-full px-3 py-2 text-xs font-black"
            >
              {PRIORITY_OPTIONS.map((pri) => (
                <option key={pri} value={pri} className="bg-white text-[#050505]">
                  {pri}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-black text-[#050505] mb-1 uppercase tracking-wider">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="brutalist-input w-full px-3 py-2 text-xs font-black"
            >
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st} className="bg-white text-[#050505]">
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-black text-[#050505] mb-1 uppercase tracking-wider">
              Sort By
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="brutalist-input w-full px-3 py-2 text-xs font-black"
            >
              <option value="newest" className="bg-white text-[#050505]">Newest First</option>
              <option value="oldest" className="bg-white text-[#050505]">Oldest First</option>
              <option value="priority_desc" className="bg-white text-[#050505]">Priority (High to Low)</option>
              <option value="priority_asc" className="bg-white text-[#050505]">Priority (Low to High)</option>
              <option value="title_asc" className="bg-white text-[#050505]">Title (A-Z)</option>
              <option value="title_desc" className="bg-white text-[#050505]">Title (Z-A)</option>
            </select>
          </div>
        </div>

        {/* Dynamic Tag Filter Cloud */}
        {(availableTags.length > 0 || activeTag) && (
          <div className="pt-3 border-t-3 border-[#050505] flex items-center gap-2 flex-wrap text-xs">
            <span className="text-[#050505] font-black uppercase">Filter by Tag:</span>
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
                onClick={() => handleTagClick(tag)}
                className={`px-2.5 py-1 text-xs font-black border-2 border-[#050505] transition-all uppercase cursor-pointer ${activeTag === tag
                    ? 'hidden'
                    : 'bg-white text-[#050505] hover:bg-[#FFD43B] shadow-[2px_2px_0_#050505]'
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
          <div className="brutalist-card brutalist-card-white p-8 flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-4 border-[#050505] border-t-[#00A86B] rounded-full animate-spin"></div>
            <p className="text-xs font-black text-[#050505] uppercase">Fetching ideas from IdeaVault...</p>
          </div>
        </div>
      ) : error ? (
        <div className="brutalist-card-lg brutalist-card-red p-8 text-center space-y-3">
          <p className="font-black text-base uppercase text-white">{error}</p>
          <button
            onClick={fetchIdeas}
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
            <h3 className="text-xl font-black text-[#050505] uppercase">No ideas found</h3>
            <p className="text-xs font-bold text-[#050505]/80">
              {search || category !== 'All' || priority !== 'All' || status !== 'All' || activeTag
                ? 'No ideas match your current search or filter criteria. Try resetting filters.'
                : 'Your vault is currently empty. Start by creating your first brilliant idea!'}
            </p>
          </div>
          {search || category !== 'All' || priority !== 'All' || status !== 'All' || activeTag ? (
            <button
              onClick={resetAllFilters}
              className="brutalist-btn brutalist-btn-yellow px-5 py-2.5 text-xs font-black uppercase"
            >
              Reset All Filters
            </button>
          ) : (
            <button
              onClick={handleOpenCreateModal}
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/70">
          <div className="brutalist-card-lg brutalist-card-white w-full max-w-md p-6 space-y-4">
            <div className="flex items-center gap-3 text-[#FF5A4F]">
              <div className="w-10 h-10 bg-[#FF5A4F] border-2 border-[#050505] shadow-[2px_2px_0_#050505] flex items-center justify-center text-white font-black shrink-0">
                !
              </div>
              <div>
                <h3 className="text-lg font-black text-[#050505] uppercase">Delete Idea?</h3>
                <p className="text-xs font-bold text-[#050505]/70">This action cannot be undone.</p>
              </div>
            </div>

            <p className="text-xs font-black text-[#050505] bg-[#FAF8F2] p-3 border-2 border-[#050505] font-mono">
              "{deletingIdea.title}"
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeletingIdea(null)}
                disabled={deleteLoading}
                className="brutalist-btn brutalist-btn-white px-4 py-2 text-xs font-black uppercase"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteIdea}
                disabled={deleteLoading}
                className="brutalist-btn brutalist-btn-red px-5 py-2 text-xs font-black uppercase flex items-center gap-2"
              >
                {deleteLoading ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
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

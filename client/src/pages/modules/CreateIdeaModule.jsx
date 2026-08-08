import React, { useState } from 'react';
import { createIdeaApi, updateIdeaApi } from '../../services/ideaService';
import { useToast } from '../../context/ToastContext';

const CATEGORY_OPTIONS = ['General', 'Work', 'Personal', 'Side Project', 'Business', 'Tech'];
const TITLE_MAX_LENGTH = 100;
const DESC_MAX_LENGTH = 2000;

const CreateIdeaModule = ({ onNavigate, onIdeaSaved, editingIdea = null }) => {
  const isEditing = Boolean(editingIdea);
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    title: editingIdea?.title || '',
    description: editingIdea?.description || '',
    category: editingIdea?.category || 'General',
    tags: Array.isArray(editingIdea?.tags) ? editingIdea.tags.join(', ') : '',
    priority: editingIdea?.priority || 'Medium',
    status: editingIdea?.status || 'Draft',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const validateField = (name, value) => {
    let err = '';
    if (name === 'title') {
      if (!value.trim()) err = 'Title is required.';
      else if (value.length > TITLE_MAX_LENGTH) err = `Title cannot exceed ${TITLE_MAX_LENGTH} characters.`;
    } else if (name === 'description') {
      if (!value.trim()) err = 'Description is required.';
      else if (value.length > DESC_MAX_LENGTH) err = `Description cannot exceed ${DESC_MAX_LENGTH} characters.`;
    }
    setFieldErrors((prev) => ({ ...prev, [name]: err }));
    return err;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const titleErr = validateField('title', formData.title);
    const descErr = validateField('description', formData.description);

    if (titleErr || descErr) {
      return;
    }

    try {
      setLoading(true);

      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category,
        tags: formData.tags,
        priority: formData.priority,
        status: formData.status,
      };

      if (isEditing) {
        await updateIdeaApi(editingIdea._id, payload);
        showToast('Idea updated successfully!', 'success');
      } else {
        await createIdeaApi(payload);
        showToast('Idea created successfully!', 'success');
      }

      if (onIdeaSaved) onIdeaSaved();
      onNavigate('ideas');
    } catch (err) {
      setError(err.message || 'Failed to save idea');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6 animate-fade-in py-4">
      {/* Creation Workspace Header */}
      <div className="brutalist-card-lg brutalist-card-white p-6 relative overflow-hidden">
        <div className="flex items-center justify-between pb-4 border-b-3 border-[#050505] mb-6 bg-[#FFD43B] text-[#050505] -mx-6 -mt-6 p-5">
          <div>
            <span className="brutalist-badge brutalist-badge-green mb-1 inline-block">Focused Creation Mode</span>
            <h2 className="text-2xl font-black uppercase tracking-tight">
              {isEditing ? 'Edit Idea' : 'Create New Idea'}
            </h2>
            <p className="text-xs font-extrabold text-[#050505]/80 uppercase mt-0.5">
              {isEditing ? 'Refine your existing concept details' : 'Distraction-free workspace for your new concept'}
            </p>
          </div>

          <button
            onClick={() => onNavigate('ideas')}
            className="px-3.5 py-1.5 text-xs font-black bg-white border-2 border-[#050505] shadow-[2px_2px_0_#050505] text-[#050505] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none uppercase cursor-pointer"
          >
            ← Back to Vault
          </button>
        </div>

        {error && (
          <div className="mb-6 p-3.5 bg-[#FF5A4F] text-white border-3 border-[#050505] shadow-[3px_3px_0_#050505] text-xs font-extrabold flex items-center gap-2">
            <svg className="w-4 h-4 shrink-0 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider">
                Idea Title <span className="text-[#FF5A4F]">*</span>
              </label>
              <span className="text-[10px] font-mono opacity-70">
                {formData.title.length}/{TITLE_MAX_LENGTH}
              </span>
            </div>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. AI-Powered Meal Planner for College Students"
              className="brutalist-input w-full px-4 py-3 text-base font-bold"
              required
              autoFocus
            />
            {fieldErrors.title && (
              <p className="mt-1 text-[11px] text-rose-400 font-medium">{fieldErrors.title}</p>
            )}
          </div>

          {/* Category & Tags Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1.5">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="brutalist-input w-full px-4 py-3 text-sm font-black"
              >
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat} className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6] font-black">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1.5">
                Tags <span className="text-[#050505]/60 dark:text-[#F3F4F6]/60 font-semibold">(comma separated)</span>
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="e.g. ai, react, startup, SaaS"
                className="brutalist-input w-full px-4 py-3 text-sm"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider">
                Idea Description <span className="text-[#FF5A4F]">*</span>
              </label>
              <span className="text-[10px] font-mono opacity-70">
                {formData.description.length}/{DESC_MAX_LENGTH}
              </span>
            </div>
            <textarea
              name="description"
              rows={6}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your idea in detail. What problem does it solve? Who is the target user? What are key initial milestones?"
              className="brutalist-input w-full px-4 py-3 text-sm resize-y leading-relaxed"
              required
            />
            {fieldErrors.description && (
              <p className="mt-1 text-[11px] text-rose-400 font-medium">{fieldErrors.description}</p>
            )}
          </div>

          {/* Priority & Status Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1.5">
                Priority Level
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="brutalist-input w-full px-4 py-3 text-sm font-black"
              >
                <option value="Low" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Low Priority</option>
                <option value="Medium" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Medium Priority</option>
                <option value="High" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">High Priority</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1.5">
                Initial Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="brutalist-input w-full px-4 py-3 text-sm font-black"
              >
                <option value="Draft" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Draft</option>
                <option value="In Progress" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">In Progress</option>
                <option value="Completed" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Completed</option>
                <option value="Archived" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Archived</option>
              </select>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-4 pt-6 border-t-3 border-[#050505]">
            <button
              type="button"
              onClick={() => onNavigate('ideas')}
              className="brutalist-btn brutalist-btn-white px-6 py-3 text-xs uppercase tracking-wider font-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="brutalist-btn brutalist-btn-green px-8 py-3 text-sm uppercase tracking-wider font-black flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Saving Concept...</span>
                </>
              ) : (
                <span>{isEditing ? 'Update Concept →' : 'Save Concept →'}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateIdeaModule;

import React, { useState, useEffect } from 'react';
import { createIdeaApi, updateIdeaApi } from '../services/ideaService';

const CATEGORY_OPTIONS = ['General', 'Work', 'Personal', 'Side Project', 'Business', 'Tech'];
const TITLE_MAX_LENGTH = 100;
const DESC_MAX_LENGTH = 2000;

const IdeaFormModal = ({ isOpen, onClose, onSuccess, initialData = null }) => {
  const isEditing = Boolean(initialData);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'General',
    tags: '',
    priority: 'Medium',
    status: 'Draft',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        category: initialData.category || 'General',
        tags: Array.isArray(initialData.tags) ? initialData.tags.join(', ') : '',
        priority: initialData.priority || 'Medium',
        status: initialData.status || 'Draft',
      });
    } else {
      setFormData({
        title: '',
        description: '',
        category: 'General',
        tags: '',
        priority: 'Medium',
        status: 'Draft',
      });
    }
    setFieldErrors({});
    setError('');
  }, [initialData, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen && !loading) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, loading, onClose]);

  if (!isOpen) return null;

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
        await updateIdeaApi(initialData._id, payload);
      } else {
        await createIdeaApi(payload);
      }

      onSuccess(isEditing ? 'Idea updated successfully!' : 'Idea created successfully!');
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save idea');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050505]/70">
      <div className="brutalist-card-lg brutalist-card-white w-full max-w-xl relative overflow-hidden">
        {/* Header Strip */}
        <div className="bg-[#FFD43B] border-b-3 border-[#050505] p-5 flex items-center justify-between text-[#050505]">
          <div>
            <h2 className="text-xl font-black uppercase tracking-tight">
              {isEditing ? 'Edit Idea' : 'Create New Idea'}
            </h2>
            <p className="text-xs font-extrabold text-[#050505]/80 uppercase mt-0.5">
              {isEditing ? 'Update your idea details below' : 'Capture your new concept into IdeaVault'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 bg-white border-2 border-[#050505] shadow-[2px_2px_0_#050505] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none text-[#050505] font-black flex items-center justify-center transition-all cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {error && (
            <div className="p-3.5 bg-[#FF5A4F] text-white border-3 border-[#050505] shadow-[3px_3px_0_#050505] text-xs font-extrabold flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Title */}
          <div>
            <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1">
              Title <span className="text-[#FF5A4F]">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. AI-Powered Meal Planner"
              className="brutalist-input w-full px-3.5 py-2.5 text-sm"
              required
            />
            {fieldErrors.title && (
              <p className="mt-1 text-[11px] text-rose-400 font-medium">{fieldErrors.title}</p>
            )}
          </div>

          {/* Category & Tags Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="brutalist-input w-full px-3.5 py-2.5 text-sm font-black"
              >
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat} className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6] font-black">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1">
                Tags <span className="text-[#050505]/60 dark:text-[#F3F4F6]/60 font-semibold">(comma separated)</span>
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="e.g. ai, react, startup"
                className="brutalist-input w-full px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1">
              Description <span className="text-[#FF5A4F]">*</span>
            </label>
            <textarea
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your idea in detail, what problem it solves, key features..."
              className="brutalist-input w-full px-3.5 py-2.5 text-sm resize-none"
              required
            />
            {fieldErrors.description && (
              <p className="mt-1 text-[11px] text-rose-400 font-medium">{fieldErrors.description}</p>
            )}
          </div>

          {/* Priority & Status Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1">
                Priority
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="brutalist-input w-full px-3.5 py-2.5 text-sm font-black"
              >
                <option value="Low" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Low</option>
                <option value="Medium" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Medium</option>
                <option value="High" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">High</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-wider mb-1">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="brutalist-input w-full px-3.5 py-2.5 text-sm font-black"
              >
                <option value="Draft" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Draft</option>
                <option value="In Progress" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">In Progress</option>
                <option value="Completed" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Completed</option>
                <option value="Archived" className="bg-white dark:bg-[#161925] text-[#050505] dark:text-[#F3F4F6]">Archived</option>
              </select>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t-3 border-[#050505]">
            <button
              type="button"
              onClick={onClose}
              className="brutalist-btn brutalist-btn-white px-4 py-2 text-xs uppercase tracking-wider font-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="brutalist-btn brutalist-btn-green px-5 py-2 text-xs uppercase tracking-wider font-black flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Saving...</span>
                </>
              ) : (
                <span>{isEditing ? 'Update Idea' : 'Save Idea'}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default IdeaFormModal;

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="glass-panel w-full max-w-xl rounded-2xl overflow-hidden shadow-2xl border border-slate-700/60 relative animate-slide-in">
        {/* Header gradient bar */}
        <div className="h-1.5 gradient-btn w-full"></div>

        {/* Modal Header */}
        <div className="p-6 pb-4 flex items-center justify-between border-b border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-slate-100">
              {isEditing ? 'Edit Idea' : 'Create New Idea'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              {isEditing ? 'Update your idea details below' : 'Capture your new concept into IdeaVault'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Title */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-300">
                Title <span className="text-rose-400">*</span>
              </label>
              <span className={`text-[10px] ${formData.title.length > TITLE_MAX_LENGTH ? 'text-rose-400 font-bold' : 'text-slate-500'}`}>
                {formData.title.length}/{TITLE_MAX_LENGTH}
              </span>
            </div>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. AI-Powered Meal Planner"
              className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border ${
                fieldErrors.title ? 'border-rose-500/80 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
              } text-slate-100 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-600`}
            />
            {fieldErrors.title && (
              <p className="mt-1 text-[11px] text-rose-400 font-medium">{fieldErrors.title}</p>
            )}
          </div>

          {/* Category & Tags Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-all"
              >
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat} className="bg-slate-900 text-slate-100">
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Tags <span className="text-slate-500 font-normal">(comma separated)</span>
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                placeholder="e.g. ai, react, startup"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-slate-300">
                Description <span className="text-rose-400">*</span>
              </label>
              <span className={`text-[10px] ${formData.description.length > DESC_MAX_LENGTH ? 'text-rose-400 font-bold' : 'text-slate-500'}`}>
                {formData.description.length}/{DESC_MAX_LENGTH}
              </span>
            </div>
            <textarea
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your idea in detail, what problem it solves, key features..."
              className={`w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border ${
                fieldErrors.description ? 'border-rose-500/80 focus:border-rose-500' : 'border-slate-800 focus:border-indigo-500'
              } text-slate-100 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all placeholder:text-slate-600 resize-none`}
            />
            {fieldErrors.description && (
              <p className="mt-1 text-[11px] text-rose-400 font-medium">{fieldErrors.description}</p>
            )}
          </div>

          {/* Priority & Status Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Priority
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-all"
              >
                <option value="Low" className="bg-slate-900 text-slate-100">Low</option>
                <option value="Medium" className="bg-slate-900 text-slate-100">Medium</option>
                <option value="High" className="bg-slate-900 text-slate-100">High</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Status
              </label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-indigo-500 transition-all"
              >
                <option value="Draft" className="bg-slate-900 text-slate-100">Draft</option>
                <option value="In Progress" className="bg-slate-900 text-slate-100">In Progress</option>
                <option value="Completed" className="bg-slate-900 text-slate-100">Completed</option>
                <option value="Archived" className="bg-slate-900 text-slate-100">Archived</option>
              </select>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 hover:bg-slate-800 text-sm font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="gradient-btn px-5 py-2 rounded-xl text-white text-sm font-semibold shadow-lg shadow-indigo-500/20 disabled:opacity-50 flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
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

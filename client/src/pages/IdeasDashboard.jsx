import React, { useState, useEffect, useCallback } from 'react';
import { getIdeasApi, updateIdeaApi, deleteIdeaApi } from '../services/ideaService';
import OverviewModule from './modules/OverviewModule';
import IdeasWorkspaceModule from './modules/IdeasWorkspaceModule';
import CreateIdeaModule from './modules/CreateIdeaModule';
import AnalyticsModule from './modules/AnalyticsModule';
import SettingsModule from './modules/SettingsModule';
import IdeaFormModal from '../components/IdeaFormModal';
import ReminderModal from '../components/ReminderModal';
import ConfirmationModal from '../components/ConfirmationModal';
import { useToast } from '../context/ToastContext';

const IdeasDashboard = ({ activeTab = 'overview', setActiveTab }) => {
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

  const handleNavigate = (moduleName) => {
    if (setActiveTab) {
      setActiveTab(moduleName);
    }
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

  const renderModuleContent = () => {
    switch (activeTab) {
      case 'ideas':
        return (
          <IdeasWorkspaceModule
            ideas={ideas}
            loading={loading}
            error={error}
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            priority={priority}
            setPriority={setPriority}
            status={status}
            setStatus={setStatus}
            activeTag={activeTag}
            setActiveTag={setActiveTag}
            sort={sort}
            setSort={setSort}
            onNavigate={handleNavigate}
            onEditIdea={handleOpenEditModal}
            onDeleteIdea={handleDeleteClick}
            onStatusChange={handleQuickStatusChange}
            onScheduleReminder={(idea) => {
              setReminderIdea(idea);
              setIsReminderModalOpen(true);
            }}
            onRetry={fetchIdeas}
          />
        );

      case 'create':
        return (
          <CreateIdeaModule
            onNavigate={handleNavigate}
            onIdeaSaved={fetchIdeas}
          />
        );

      case 'analytics':
        return (
          <AnalyticsModule
            ideas={ideas}
            stats={stats}
          />
        );

      case 'settings':
        return (
          <SettingsModule
            stats={stats}
          />
        );

      case 'overview':
      default:
        return (
          <OverviewModule
            ideas={ideas}
            stats={stats}
            onNavigate={handleNavigate}
            onEditIdea={handleOpenEditModal}
            onDeleteIdea={handleDeleteClick}
            onStatusChange={handleQuickStatusChange}
            onScheduleReminder={(idea) => {
              setReminderIdea(idea);
              setIsReminderModalOpen(true);
            }}
          />
        );
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Dynamic Workspace Module Rendering */}
      {renderModuleContent()}

      {/* Quick Edit Modal */}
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
      <ConfirmationModal
        isOpen={Boolean(deletingIdea)}
        title="Delete Idea?"
        message={deletingIdea ? `Are you sure you want to delete "${deletingIdea.title}"? This action cannot be undone.` : ''}
        confirmText="Delete Idea"
        cancelText="Cancel"
        variant="danger"
        isLoading={deleteLoading}
        onConfirm={confirmDeleteIdea}
        onCancel={() => setDeletingIdea(null)}
      />
    </div>
  );
};

export default IdeasDashboard;

import React, { useEffect } from 'react';

const ConfirmationModal = ({
  isOpen,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger', // 'danger' | 'warning' | 'info'
  isLoading = false,
  onConfirm,
  onCancel,
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen && !isLoading) {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isLoading, onCancel]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9990] flex items-center justify-center p-4 bg-[#050505]/70 animate-fade-in">
      <div
        className="relative w-full max-w-md brutalist-card-lg brutalist-card-white p-6 space-y-4 shadow-[6px_6px_0_#050505] animate-slide-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-[#FF5A4F] border-2 border-[#050505] shadow-[2px_2px_0_#050505] flex items-center justify-center text-white font-black shrink-0">
            !
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-black text-[#050505] dark:text-[#F3F4F6] uppercase tracking-tight">
              {title}
            </h3>
            <p className="mt-1 text-xs font-bold text-[#050505]/80 dark:text-[#F3F4F6]/80 leading-relaxed">
              {message}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t-3 border-[#050505]">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="brutalist-btn brutalist-btn-white px-4 py-2 text-xs font-black uppercase"
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className="brutalist-btn brutalist-btn-red px-5 py-2 text-xs font-black uppercase flex items-center gap-2"
          >
            {isLoading && (
              <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            )}
            <span>{confirmText}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;

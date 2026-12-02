import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function ToastContainer({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((toast) => {
        const Icon =
          toast.type === 'error'
            ? AlertCircle
            : toast.type === 'success'
              ? CheckCircle2
              : Info;
        const iconColor =
          toast.type === 'error'
            ? 'var(--negative)'
            : toast.type === 'success'
              ? 'var(--positive)'
              : 'var(--accent-primary)';

        return (
          <div key={toast.id} className={`toast-item ${toast.type || 'info'}`}>
            <Icon size={18} style={{ color: iconColor, flexShrink: 0, marginTop: 1 }} />
            <div style={{ flex: 1 }}>
              {toast.title && (
                <div style={{ fontWeight: 600, marginBottom: 2 }}>{toast.title}</div>
              )}
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
                {toast.message}
              </div>
            </div>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                padding: 2,
              }}
              aria-label="Dismiss notification"
            >
              <X size={14} />
            </button>
          </div>
        );
      })}
    </div>
  );
}

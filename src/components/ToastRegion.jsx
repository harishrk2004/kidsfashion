import { useUI } from '../context/UIContext.jsx';

export default function ToastRegion() {
  const { toasts } = useUI();

  return (
    <div className="toast-region" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast">
          {toast.message}
        </div>
      ))}
    </div>
  );
}

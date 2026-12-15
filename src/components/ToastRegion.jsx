import { useStore } from '../context/StoreContext.jsx';

export default function ToastRegion() {
  const { toasts } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-region" aria-live="polite">
      {toasts.map((toast) => (
        <div className="toast" key={toast.id}>
          {toast.message}
        </div>
      ))}
    </div>
  );
}

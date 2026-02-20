export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div
      data-testid="modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: "var(--backdrop-overlay)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <div
        data-testid="modal-content"
        className="glass-card rounded-2xl w-full max-w-md mx-4 overflow-hidden"
        style={{ boxShadow: "var(--shadow-modal)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ borderBottom: "1px solid var(--border-primary)" }}
        >
          <h2 data-testid="modal-title" className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            {title}
          </h2>
          <button
            data-testid="modal-close"
            onClick={onClose}
            className="text-xl leading-none cursor-pointer transition-colors"
            style={{ color: "var(--text-muted)" }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

// components/ParagraphModal.jsx
"use client";

export default function ParagraphModal({ open, onClose, content }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
      <div className="bg-white w-full max-w-4xl rounded-xl shadow-lg p-6 max-h-[85vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4 border-b pb-2">
          <h2 className="text-xl font-semibold">Comprehensive Paragraph</h2>
        </div>

        <p className="text-sm leading-relaxed whitespace-pre-line">{content}</p>

        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#1C3141] text-white rounded-md shadow w-40"
          >
            Minimise
          </button>
        </div>
      </div>
    </div>
  );
}

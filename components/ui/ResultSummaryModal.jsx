// components/ResultSummaryModal.jsx
"use client";

import { useRouter } from "next/navigation";

export default function ResultSummaryModal({
  open,
  questions,
  answers,
  status,
  timeLeft,
  formatTime,
}) {
  const router = useRouter();

  if (!open) return null;

  const total = questions.length;
  const answered = Object.keys(answers).length;
  const marked = status.filter(
    (s) => s === "review" || s === "answered-review"
  ).length;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
      <div className="bg-white max-w-md w-full rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4 border-b pb-2">Exam Summary</h2>

        <div className="space-y-3 text-lg">
          <p>
            <span className="font-semibold">Remaining Time:</span>{" "}
            {formatTime(timeLeft)}
          </p>
          <p>
            <span className="font-semibold">Total Questions:</span> {total}
          </p>
          <p>
            <span className="font-semibold">Questions Answered:</span>{" "}
            {answered}
          </p>
          <p>
            <span className="font-semibold">Marked for Review:</span>{" "}
            {marked}
          </p>
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={() => router.push("/step/result")}
            className="px-6 py-2 bg-green-700 text-white rounded-md"
          >
            Submit Exam
          </button>
        </div>
      </div>
    </div>
  );
}

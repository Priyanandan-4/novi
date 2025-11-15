// @ts-nocheck
"use client";

import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setQuestions,
  selectAnswer,
  markForReview,
  goNext,
  goPrev,
  jumpTo,
} from "@/redux/slices/examSlice";
import Header from "@/components/layout/Navbar";
import { useRouter } from "next/navigation";

const BASE_URL = "https://nexlearn.noviindusdemosites.in";

/* --------------------------------------------------
    PARAGRAPH MODAL
--------------------------------------------------- */
const ParagraphModal = ({ open, onClose, content }) => {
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
};

/* --------------------------------------------------
    RESULT SUMMARY MODAL
--------------------------------------------------- */
const ResultSummaryModal = ({
  open,
  questions,
  answers,
  status,
  timeLeft,
  formatTime,
}) => {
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
};

/* --------------------------------------------------
    MAIN MCQ PAGE
--------------------------------------------------- */
export default function MCQPage() {
  const dispatch = useDispatch();
  const { questions, currentIndex, answers, status } = useSelector(
    (state) => state.exam
  );

  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [showResult, setShowResult] = useState(false);

  /* ---------------------- TIMER ---------------------- */
  const TOTAL_TIME = 20 * 60; // 20 minutes
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);

  const formatTime = (seconds) => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  useEffect(() => {
    if (timeLeft <= 0) {
      setShowResult(true);
      return;
    }

    const timer = setInterval(() => setTimeLeft((p) => p - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  /* ---------------------- PARAGRAPH ---------------------- */
  const paragraphText = `
Ancient Indian history spans several millennia...
(Your long paragraph continues here)
`;

  /* ---------------------- FETCH QUESTIONS ---------------------- */
  useEffect(() => {
    const fetchQuestions = async () => {
      const token = localStorage.getItem("token");

      const res = await fetch(`${BASE_URL}/question/list?limit=1000`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (data.success) dispatch(setQuestions(data.questions));

      setLoading(false);
    };

    fetchQuestions();
  }, [dispatch]);

  if (loading || questions.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center text-xl">
        Loading exam...
      </div>
    );
  }

  const q = questions[currentIndex];
  const selectedOption = answers[q.id] || null;

  const questionImageUrl = q.image
    ? `${BASE_URL}${q.image.startsWith("/") ? q.image : "/" + q.image}`
    : null;

  return (
    <>
      <Header />

      <div className="min-h-screen bg-[#f5f9fc] p-4 md:p-6 flex flex-col lg:flex-row gap-6 ">

        {/* LEFT SIDE CONTENT */}
        <div className="flex-1">
          <h1 className="text-xl font-semibold mb-4">MCQ Test</h1>

          <div className="bg-white shadow-md rounded-xl p-4 md:p-6">

            <div className="flex flex-col sm:flex-row justify-between mb-4 gap-3">
              <button
                onClick={() => setShowModal(true)}
                className="px-4 py-2 bg-[#177A9C] text-white rounded-md w-full sm:w-auto"
              >
                Read Comprehensive Paragraph
              </button>

              <div className="text-sm bg-gray-200 px-3 py-1 rounded-md text-center">
                {currentIndex + 1}/{questions.length}
              </div>
            </div>

            <p className="mb-4 font-medium text-base md:text-lg">
              {currentIndex + 1}. {q.question}
            </p>

            {questionImageUrl && (
              <img
                src={questionImageUrl}
                className="w-full max-h-64 rounded-md object-contain bg-gray-100 mb-6"
              />
            )}

            {/* OPTIONS */}
            <div className="space-y-4">
              {q.options.map((opt) => (
                <label
                  key={opt.id}
                  onClick={() =>
                    dispatch(
                      selectAnswer({
                        questionId: q.id,
                        optionId: opt.id,
                        index: currentIndex,
                      })
                    )
                  }
                  className="flex items-center gap-3 p-3 rounded-lg border cursor-pointer"
                >
                  <div
                    className={`w-4 h-4 rounded-full border-2 ${
                      selectedOption === opt.id
                        ? "border-[#1C3141] bg-[#1C3141]"
                        : "border-gray-400 bg-white"
                    }`}
                  ></div>

                  <span>{opt.option}</span>
                </label>
              ))}
            </div>

            {/* NAVIGATION BUTTONS */}
            <div className="flex flex-col sm:flex-row mt-6 gap-4">
              <button
                onClick={() => dispatch(markForReview(currentIndex))}
                className="w-full bg-[#800080] text-white px-4 py-2 rounded-md"
              >
                Mark for Review
              </button>

              <button
                onClick={() => dispatch(goPrev())}
                disabled={currentIndex === 0}
                className="w-full bg-gray-300 px-4 py-2 rounded-md text-[#1C3141]"
              >
                Previous
              </button>

              {currentIndex === questions.length - 1 ? (
                <button
                  onClick={() => setShowResult(true)}
                  className="w-full bg-green-700 text-white px-4 py-2 rounded-md"
                >
                  Submit
                </button>
              ) : (
                <button
                  onClick={() => dispatch(goNext())}
                  className="w-full bg-[#1C3141] text-white px-4 py-2 rounded-md"
                >
                  Next
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ---------------------- RIGHT SIDE ---------------------- */}

        <div className="flex flex-col w-full lg:w-[380px]">

          {/* TIMER EXACTLY LIKE YOU ASKED → TOP RIGHT ABOVE BOX */}
      {/* TIMER RIGHT-ALIGNED */}
<div className="w-full flex justify-end mb-4">
  <div className="px-4 py-2 text-sm lg:text-lg font-semibold text-black">
    Remaining Time:
    <span className="ml-2 px-2 py-1 bg-[#1C3141] text-white rounded">
      {formatTime(timeLeft)}
    </span>
  </div>
</div>


          {/* QUESTION GRID BOX */}
          <div className="w-full bg-white rounded-xl shadow-md p-4 h-fit">
            <h2 className="font-semibold mb-2 text-lg">Question No. Sheet:</h2>

            <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-5 gap-2">
              {questions.map((_, index) => {
                let s = status[index] || "not-attended";
                let color = "";
                let border = "";

                if (s === "not-attended") color = "bg-[#EE3535] text-white";
                if (s === "attended") color = "bg-[#4CAF50] text-white";
                if (s === "review") color = "bg-[#800080] text-white";
                if (s === "answered-review") {
                  color = "bg-[#4CAF50] text-white";
                  border = "border-2 border-[#800080]";
                }

                return (
                  <div
                    key={index}
                    onClick={() => dispatch(jumpTo(index))}
                    className={`${color} ${border} w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-md cursor-pointer`}
                  >
                    {index + 1}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* MODALS */}
      <ParagraphModal
        open={showModal}
        onClose={() => setShowModal(false)}
        content={paragraphText}
      />

      <ResultSummaryModal
        open={showResult}
        questions={questions}
        answers={answers}
        status={status}
        timeLeft={timeLeft}
        formatTime={formatTime}
      />
    </>
  );
}
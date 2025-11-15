// @ts-nocheck
"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { CheckCircle, XCircle, Square, ClipboardList } from "lucide-react";
import Header from "@/components/layout/Navbar";

export default function Page() {
  const examState = useSelector((state) => state.exam);

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [status, setStatus] = useState([]);

  useEffect(() => {
    const q =
      examState.questions.length > 0
        ? examState.questions
        : JSON.parse(localStorage.getItem("questions") || "[]");

    const a =
      Object.keys(examState.answers).length > 0
        ? examState.answers
        : JSON.parse(localStorage.getItem("answers") || "{}");

    const s =
      examState.status.length > 0
        ? examState.status
        : JSON.parse(localStorage.getItem("status") || "[]");

    setQuestions(q);
    setAnswers(a);
    setStatus(s);
  }, [examState]);

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center text-xl">
        Loading Result...
      </div>
    );
  }

  const totalQuestions = questions.length;

  const correctAnswers = questions.filter((q) => {
    const selected = answers[q.id];
    const correct = q.options.find((o) => o.is_correct)?.id;
    return selected === correct;
  }).length;

  const incorrectAnswers = questions.filter((q) => {
    const selected = answers[q.id];
    const correct = q.options.find((o) => o.is_correct)?.id;
    return selected && selected !== correct;
  }).length;

  const notAttended = totalQuestions - correctAnswers - incorrectAnswers;
  const marksObtained = correctAnswers;

  return (
    <> <Header/>
    <div className=" flex  justify-center  p-4">
       
      <div className="bg-white rounded-xl  shadow-lg w-full max-w-sm p-6">

        <div className="bg-gradient-to-r from-[#0077b6] to-[#00b4d8] text-white rounded-lg p-6 text-center">
          <p className="text-lg font-semibold">Marks Obtained:</p>
          <h1 className="text-4xl font-bold mt-1">
            {marksObtained} / {totalQuestions}
          </h1>
        </div>

        <div className="mt-6 space-y-4">

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <ClipboardList className="text-yellow-500" size={22} />
              <span className="text-gray-800 font-medium">Total Questions:</span>
            </div>
            <span className="text-gray-900 font-semibold">{totalQuestions}</span>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <CheckCircle className="text-green-600" size={22} />
              <span className="text-gray-800 font-medium">Correct Answers:</span>
            </div>
            <span className="text-gray-900 font-semibold">{correctAnswers}</span>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <XCircle className="text-red-600" size={22} />
              <span className="text-gray-800 font-medium">Incorrect Answers:</span>
            </div>
            <span className="text-gray-900 font-semibold">{incorrectAnswers}</span>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Square className="text-gray-600" size={22} />
              <span className="text-gray-800 font-medium">Not Attended:</span>
            </div>
            <span className="text-gray-900 font-semibold">{notAttended}</span>
          </div>
        </div>

        <button
          onClick={() => (window.location.href = "/")}
          className="mt-8 w-full bg-[#1C3141] text-white py-3 rounded-lg text-lg font-semibold hover:bg-[#1b263b] transition"
        >
          Done
        </button>
      </div>
    </div>
    </>
  );
}

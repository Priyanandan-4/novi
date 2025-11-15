// examSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  questions: [],
  currentIndex: 0,
  answers: {},       // { questionId: optionId }
  status: [],        // ["not-attended", "attended", "review", "answered-review"]
};

export const examSlice = createSlice({
  name: "exam",
  initialState,

  reducers: {
    // Load questions + default status
    setQuestions: (state, action) => {
      state.questions = action.payload;
      state.status = action.payload.map(() => "not-attended");
    },

    // Select answer
    selectAnswer: (state, action) => {
      const { questionId, optionId, index } = action.payload;

      state.answers[questionId] = optionId;

      // If previously review → answered-review
      if (state.status[index] === "review") {
        state.status[index] = "answered-review";
      } else {
        state.status[index] = "attended";
      }
    },

    // Mark for Review
    markForReview: (state, action) => {
      const index = action.payload;
      const qId = state.questions[index].id;

      // FIX → check answer properly
      const isAnswered = state.answers[qId] !== undefined && state.answers[qId] !== null;

      if (isAnswered) {
        state.status[index] = "answered-review";
      } else {
        state.status[index] = "review";
      }
    },

    goNext: (state) => {
      if (state.currentIndex < state.questions.length - 1) state.currentIndex++;
    },

    goPrev: (state) => {
      if (state.currentIndex > 0) state.currentIndex--;
    },

    jumpTo: (state, action) => {
      state.currentIndex = action.payload;
    },
  },
});

export const {
  setQuestions,
  selectAnswer,
  markForReview,
  goNext,
  goPrev,
  jumpTo,
} = examSlice.actions;

export default examSlice.reducer;

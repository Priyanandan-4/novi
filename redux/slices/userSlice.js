import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  mobile: "",
  token: "",
  refreshToken: "",
  userExist: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserData(state, action) {
      state.mobile = action.payload.mobile;
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      state.userExist = action.payload.userExist;
    },
    clearUser(state) {
      state.mobile = "";
      state.token = "";
      state.refreshToken = "";
      state.userExist = false;
    },
  },
});

export const { setUserData, clearUser } = userSlice.actions;
export default userSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";

const userSlices = createSlice({
  name: "user",
  initialState: [],
  reducers: {
    addUser(state, action) {
      state.push(action.payload);
      console.log(action.payload);
    },
    removeSingleUser(state, action) {
      state.splice(action.payload, 1);
    },
    removeAllUser(state, action) {
      return [];
    },
  },
});
export const { addUser, removeAllUser, removeSingleUser } = userSlices.actions;

export default userSlices.reducer;

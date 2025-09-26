import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { jsonAxios } from "../api/axiosConfig";

export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  const res = await jsonAxios.get("/posts");
  return res.data;
});

const postSlice = createSlice({
  name: "posts",
  initialState: {
    list: [],
    status: "idle", // "loading" | "succeeded" | "failed"
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export default postSlice.reducer;

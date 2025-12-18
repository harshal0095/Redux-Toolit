import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = 'http://localhost:3000/students';

export const fetchStudentsAsync = createAsyncThunk(
  'students/fetchStudentsAsync',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(API_URL);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to fetch students');
    }
  }
);

export const addStudentAsync = createAsyncThunk(
  'students/addStudentAsync',
  async (student, { rejectWithValue }) => {
    try {
      const response = await axios.post(API_URL, student);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to add student');
    }
  }
);

export const updateStudentAsync = createAsyncThunk(
  'students/updateStudentAsync',
  async (student, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/${student.id}`, student);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to update student');
    }
  }
);

export const deleteStudentAsync = createAsyncThunk(
  'students/deleteStudentAsync',
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to delete student');
    }
  }
);

const initialState = {
  list: [],
  loading: false,
  error: null,
};

const studentSlice = createSlice({
  name: 'students',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStudentsAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStudentsAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchStudentsAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch students';
      })
      .addCase(addStudentAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addStudentAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.list.push(action.payload);
      })
      .addCase(addStudentAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to add student';
      })
      .addCase(updateStudentAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateStudentAsync.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.list.findIndex(s => s.id === action.payload.id);
        if (index !== -1) {
          state.list[index] = action.payload;
        }
      })
      .addCase(updateStudentAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to update student';
      })
      .addCase(deleteStudentAsync.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteStudentAsync.fulfilled, (state, action) => {
        state.loading = false;
        state.list = state.list.filter(s => s.id !== action.payload);
      })
      .addCase(deleteStudentAsync.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to delete student';
      });
  },
});

export default studentSlice.reducer;

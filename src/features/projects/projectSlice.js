import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/api';

export const fetchProjects = createAsyncThunk(
  'projects/fetchProjects',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await api.get('/projects');
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

export const addProject = createAsyncThunk(
  'projects/addProject',
  async (project, { rejectWithValue }) => {
    try {
      const { data } = await api.post('/projects', project);
      return data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

const projectSlice = createSlice({
  name: 'projects',
  initialState: { projects: [], loading: false, error: null },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchProjects.pending, state => { state.loading = true; state.error = null })
      .addCase(fetchProjects.fulfilled, (state, action) => { state.loading = false; state.projects = action.payload })
      .addCase(fetchProjects.rejected, (state, action) => { state.loading = false; state.error = action.payload })

      .addCase(addProject.pending, state => { state.loading = true; state.error = null })
      .addCase(addProject.fulfilled, (state, action) => { state.loading = false; state.projects.push(action.payload) })
      .addCase(addProject.rejected, (state, action) => { state.loading = false; state.error = action.payload })
  }
});

export default projectSlice.reducer;

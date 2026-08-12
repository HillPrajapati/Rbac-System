import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:5000/api/role";

// Get Departments
export const getRoleFrontend = createAsyncThunk(
  "Role/getRole",
  async (filterBody) => {
    const response = await axios.post(`${API}/getRole`, filterBody);
    return response.data;
  }
);
    
// Add Department
export const addRoleFrontend = createAsyncThunk(
  "Role/addRole",
  async (name) => {
    const response = await axios.post(
      `${API}/createRole`,
      {name}
    );
    return response.data.data;
  }
);

// edit
export const editRoleFrontend = createAsyncThunk(
  "Role/editRole",
  async (editData) => {
    const response = await axios.post(
      `${API}/updateRole`,
      editData
    );
    return response.data.data;
  }
);

//delete
export const deletRoleFrontend = createAsyncThunk(
  "Role/deleteRole",
  async (id) => {
    const response = await axios.post(
      `${API}/deleteRole`,
      {id}
    );
    return response.data.data;
  }
);

export const findByIdRoleFrontend = createAsyncThunk(
  "Role/findByIdRole",
  async (id) => {
    const response = await axios.post(
      `${API}/findByIdRole`,
      {id}
    );
    return response.data.data;
  }
);

const roleSlice = createSlice({
  name: "Role",
  initialState: {
    roles: [],
    count: 0,
    roleObj: {},
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder

      // Get
      .addCase(getRoleFrontend.pending, (state) => {
        state.loading = true;
      })
      .addCase(getRoleFrontend.fulfilled, (state, action) => {
        state.loading = false;
        state.roles = action.payload.data;
        state.count = action.payload.count;

      })
      .addCase(getRoleFrontend.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Add
      .addCase(addRoleFrontend.pending, (state) => {
        state.loading = true;
      })
      .addCase(addRoleFrontend.fulfilled, (state, action) => {
        state.loading = false;
        state.roles.push(action.payload);
      })
      .addCase(addRoleFrontend.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      //edit
       .addCase(editRoleFrontend.pending, (state) => {
        state.loading = true;
      })
      .addCase(editRoleFrontend.fulfilled, (state, action) => {
        state.loading = false;
        state.roles.push(action.payload);
      })
      .addCase(editRoleFrontend.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      //findById obj
       .addCase(findByIdRoleFrontend.pending, (state) => {
        state.loading = true;
      })
      .addCase(findByIdRoleFrontend.fulfilled, (state, action) => {
        state.loading = false;
        state.roleObj= action.payload;
      })
      .addCase(findByIdRoleFrontend.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      //delete
       .addCase(deletRoleFrontend.pending, (state) => {
        state.loading = true;
      })
      .addCase(deletRoleFrontend.fulfilled, (state, action) => {
        state.loading = false;
        state.roles= state.roles.filter((d) => d._id !== action.payload._id);
      })
      .addCase(deletRoleFrontend.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
  },
});

export default roleSlice.reducer;

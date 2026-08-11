import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:5000/api/department";

// Get Departments
export const getDepartments = createAsyncThunk(
  "department/getDepartments",
  async (filterData) => {
    const response = await axios.post(`${API}/getDepartment`, filterData);
    return response.data;
  }
);

// Add Department
export const addDepartment = createAsyncThunk(
  "department/addDepartment",
  async (departmentData) => {
    const response = await axios.post(
      `${API}/createDepartment`,
      departmentData
    );
    return response.data.data;
  }
);

// edit
export const editDepartment = createAsyncThunk(
  "department/editDepartment",
  async (editData) => {
    const response = await axios.post(
      `${API}/updateDepartment`,
      editData
    );
    return response.data.data;
  }
);

//delete
export const deleteDepartmentInFrontend = createAsyncThunk(
  "department/deleteDepartment",
  async (id) => {
    const response = await axios.post(
      `${API}/deleteDepartment`,
      {id}
    );
    return response.data.data;
  }
);

export const findByIdDepartment = createAsyncThunk(
  "department/findByIdDepartment",
  async (id) => {
    const response = await axios.post(
      `${API}/findByIdDepartment`,
      {id}
    );
    return response.data.data;
  }
);

const departmentSlice = createSlice({
  name: "department",
  initialState: {
    departments: [],
    count: 0,
    departmentObj: {},
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder

      // Get
      .addCase(getDepartments.pending, (state) => {
        state.loading = true;
      })
      .addCase(getDepartments.fulfilled, (state, action) => {
        state.loading = false;
        state.departments = action.payload.data;
        state.count = action.payload.count;

      })
      .addCase(getDepartments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Add
      .addCase(addDepartment.pending, (state) => {
        state.loading = true;
      })
      .addCase(addDepartment.fulfilled, (state, action) => {
        state.loading = false;
        state.departments.push(action.payload);
      })
      .addCase(addDepartment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      //edit
       .addCase(editDepartment.pending, (state) => {
        state.loading = true;
      })
      .addCase(editDepartment.fulfilled, (state, action) => {
        state.loading = false;
        state.departments.push(action.payload);
      })
      .addCase(editDepartment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      //findById obj
       .addCase(findByIdDepartment.pending, (state) => {
        state.loading = true;
      })
      .addCase(findByIdDepartment.fulfilled, (state, action) => {
        state.loading = false;
        state.departmentObj= action.payload;
      })
      .addCase(findByIdDepartment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      //delete
       .addCase(deleteDepartmentInFrontend.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteDepartmentInFrontend.fulfilled, (state, action) => {
        state.loading = false;
        state.departments= state.departments.filter((d) => d._id !== action.payload._id);
      })
      .addCase(deleteDepartmentInFrontend.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
  },
});

export default departmentSlice.reducer;

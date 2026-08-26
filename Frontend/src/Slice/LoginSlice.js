import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:5000/api/register-login";

// Get Departments
export const getLoginFrontend = createAsyncThunk(
  "Login/getLogin",
  async (login) => {
    const response = await axios.post(`${API}/login`, login);
        localStorage.setItem('Token',response.data.token)

    return response.data;
  }
);
    


const loginSlice = createSlice({
  name: "Login",
  initialState: {
    userData: [],
    token:'',
    loading: false,
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.token = "";
      state.userData = [];
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Get
      .addCase(getLoginFrontend.pending, (state) => {
        state.loading = true;
      })
      .addCase(getLoginFrontend.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.userData = action.payload.userData;

      })
      .addCase(getLoginFrontend.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

     
  },
});

export const { logout } = loginSlice.actions;

export default loginSlice.reducer;

import { configureStore } from "@reduxjs/toolkit";
import departmentReducer from "../src/Slice/DepartmentSlice";
import roleReducer from "../src/Slice/RoleSlice"
import loginReducer from "../src/Slice/LoginSlice"

export const store = configureStore({
  reducer: {
    department: departmentReducer,
    Role: roleReducer,
    Login: loginReducer
  },
});

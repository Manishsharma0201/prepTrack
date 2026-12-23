import { createSlice } from "@reduxjs/toolkit";

// {
//   id: "unique-id",
//   title: "React Redux Toolkit",
//   category: "React",
//   resourceUrl: "",
//   progress: 50,
//   notes: "",
//   createdAt: "date",
//   updatedAt: "date"
// }

const learningSlice = createSlice({
  name: "learning",
  initialState: {
    resources: [],
  },
  reducers: {
    addResource:(state,action)=>{
      state.resources.push(action.payload);
    },
    updateResource:(state,action)=>{
      const res = state.resources.find(
        (resource) => resource.id === action.payload.id,
      );
      if (res) {
        Object.assign(res, action.payload);
      }
    },
    deleteResource: (state, action) => {
      const afterDelete = state.resources.filter(
        (resource) => resource.id !== action.payload,
      );
      state.resources = afterDelete;
    },
    updateProgress:(state,action)=>{
      const res = state.resources.find(
        (resource) => resource.id === action.payload.id,
      );
      if (res){
        res.progress = action.payload.progress;
        res.updatedAt = action.payload.updatedAt;
      }
    }
  },
});

export const {addResource, updateResource, deleteResource, updateProgress}=learningSlice.actions;
export default learningSlice.reducer;
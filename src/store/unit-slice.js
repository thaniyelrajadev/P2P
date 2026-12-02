import { createSlice } from '@reduxjs/toolkit';



const loadStoredUnit = () => {
  try {
    return JSON.parse(localStorage.getItem("selectedUnit")) || null;
  } catch (e) {
    return null;
  }
};


const unitSlice = createSlice({
  name: 'unit',
  initialState: {
    selectedUnit: loadStoredUnit(),
  },
  reducers: {
    setSelectedUnit(state, action) {
      state.selectedUnit = action.payload;
    },
    clearSelectedUnit(state) {
      state.selectedUnit = null;
      localStorage.removeItem("selectedUnit");
    },
  },
});

export const unitActions = unitSlice.actions;
export default unitSlice;
import { createSlice } from '@reduxjs/toolkit';

const activityTrackerSlice = createSlice({
  name: 'activityTracker',
  initialState: {
   
    releaseTrackId: "",
    activityId: "",
   
    sidebardata: [],
    showsideBar: false
  },
  reducers: {
    // Safe update: Only update fields that are provided
    setActivityDetails(state, action) {
      const payload = action.payload;

      state.activityId = payload.activityId ?? state.activityId;
      state.releaseTrackId = payload.releaseTrackId ?? state.releaseTrackId;
     
    },

    // Optional: update only activityId
    setActivityId(state, action) {
      state.activityId = action.payload.activityId;
    },

    // Optional: update sidebardata
    setSidebarData(state, action) {
      state.sidebardata = action.payload;
    },

    // Optional: toggle sidebar visibility
    toggleSidebar(state) {
      state.showsideBar = !state.showsideBar;
    }
  },
});

export const activityTrackerActions = activityTrackerSlice.actions;
export default activityTrackerSlice.reducer;

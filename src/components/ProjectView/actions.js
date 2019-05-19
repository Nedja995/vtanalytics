/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import { fbFetchCharts } from '../../libs/firebase';

// export const openProject = project => ({
//   type: 'OPEN_PROJECT',
//   project,
// });

// export const setActiveProject = uuid => ({
//   type: 'SET_ACTIVE_PROJECT',
//   uuid,
// });

export const setActiveProject = uuid => async (dispatch) => {
  dispatch({
    type: 'SET_ACTIVE_PROJECT',
    uuid,
  });
};

// export const openAddChartModal = () => ({
//   type: 'OPEN_ADD_CHART_MODAL',
// });
// export const closeAddChartModal = () => ({
//   type: 'CLOSE_ADD_CHART_MODAL',
// });

// export const fetchProjectsStats = createActionThunk('FETCH_PROJECTS_STATS',
//   projects => esFetchProjectStats(projects));

export const fetchCharts = createActionThunk(
  'FETCH_CHARTS',
  () => fbFetchCharts(),
);

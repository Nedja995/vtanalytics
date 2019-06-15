/* eslint-disable arrow-parens */
/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import {
  // FETCH_PROJECTS,
  // FETCH_PROJECTS_STATS,
  // FETCH_VISUALIZATIONS,
  // SAVE_PROJECT_META_STARTED,
  // SAVE_PROJECT_META_SUCCEEDED,
  // SAVE_VISUALIZATION_STARTED,
  // SAVE_VISUALIZATION_SUCCEEDED,
  // REMOVE_PROJECT,
  SAVE_NEW_LAYOUT,
  SAVE_NEW_LAYOUT_SUCCEEDED,
} from '../constants/action-types';

import {
  // fbFetchProjects,
  // fbFetchCharts,
  fbUpdateProject,
  fbSaveVisualization,
  fbSaveNewLayout,
} from '../libs/firebase';
// import {
//   esFetchProjectStats,
// } from '../libs/elasticsearch';
// import { dbRemoveProject } from '../libs/server-client';
// import { loadLocalVisualizationsSpec } from '../libs/loadLocalVisualizationsSpec';
import { selectOpenedProject } from '../selectors';

// export const fetchProjects = createActionThunk(
//   FETCH_PROJECTS,
//   () => fbFetchProjects(),
// );

// export const fetchProjectsStats = createActionThunk(
//   FETCH_PROJECTS_STATS,
//   projects => esFetchProjectStats(projects),
// );

// export const fetchVisualizations = createActionThunk(
//   FETCH_VISUALIZATIONS,
//   // Only from server
//   () => fbFetchCharts(),
//   // Only from local
//   // () => loadLocalVisualizationsSpec(),
//   // Mixed local and server
//   // async () => {
//   //   const fromServer = await fbFetchCharts();
//   //   const local = await loadLocalVisualizationsSpec();
//   //   return [...fromServer, ...local];
//   // },
// );

// export const saveOpenedProjectMeta = () => async (dispatch, getState) => {
//   dispatch({
//     type: SAVE_PROJECT_META_STARTED,
//   });
//   const state = getState();
//   const openedProject = selectOpenedProject(state);
//   const res = await fbUpdateProject(openedProject.meta);
//   dispatch({
//     type: SAVE_PROJECT_META_SUCCEEDED,
//     project: openedProject.meta,
//   });
// };

export const saveNewLayout = (name) => async (dispatch, getState) => {
  dispatch({
    type: SAVE_NEW_LAYOUT,
  });
  const state = getState();
  const openedProject = selectOpenedProject(state);
  const res = await fbSaveNewLayout(
    name,
    openedProject.meta.visualizations || [],
    openedProject.meta.layouts || {});
  dispatch({
    type: SAVE_NEW_LAYOUT_SUCCEEDED,
  });
};

// export const saveVisualization = visualizationSpec => async (dispatch) => {
//   dispatch({
//     type: SAVE_VISUALIZATION_STARTED,
//   });
//   const res = await fbSaveVisualization(visualizationSpec);
//   dispatch({
//     type: SAVE_VISUALIZATION_SUCCEEDED,
//     visualization: visualizationSpec,
//   });
// };


// export const removeProject = createActionThunk(
//   REMOVE_PROJECT,
//   id => dbRemoveProject(id),
// );
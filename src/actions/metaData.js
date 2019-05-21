/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import {
  FETCH_PROJECTS,
  FETCH_PROJECTS_STATS,
  FETCH_VISUALIZATIONS,
  SAVE_PROJECT_META_STARTED,
  SAVE_PROJECT_META_SUCCEEDED,
  SAVE_VISUALIZATION_STARTED,
  SAVE_VISUALIZATION_SUCCEEDED,
} from '../constants/action-types';

import {
  fbFetchProjects,
  fbFetchCharts,
  fbUpdateProject,
  fbSaveVisualization,
} from '../libs/firebase';
import {
  esFetchProjectStats,
} from '../libs/elasticsearch';
// import { loadLocalVisualizationsSpec } from '../libs/loadLocalVisualizationsSpec';

export const fetchProjects = createActionThunk(
  FETCH_PROJECTS,
  () => fbFetchProjects(),
);

export const fetchProjectsStats = createActionThunk(
  FETCH_PROJECTS_STATS,
  projects => esFetchProjectStats(projects),
);

export const fetchVisualizations = createActionThunk(
  FETCH_VISUALIZATIONS,
  // Only from server
  () => fbFetchCharts(),
  // Only from local
  // () => loadLocalVisualizationsSpec(),
  // Mixed local and server
  // async () => {
  //   const fromServer = await fbFetchCharts();
  //   const local = await loadLocalVisualizationsSpec();
  //   return [...fromServer, ...local];
  // },
);

export const saveOpenedProjectMeta = () => async (dispatch, getState) => {
  dispatch({
    type: SAVE_PROJECT_META_STARTED,
  });
  const { uuid, opened } = getState().workspace;
  const openedProject = opened.find(i => i.uuid === uuid);
  console.log(openedProject);
  const res = await fbUpdateProject(openedProject.meta);
  dispatch({
    type: SAVE_PROJECT_META_SUCCEEDED,
    project: openedProject.meta,
  });
};

export const saveVisualization = visualizationSpec => async (dispatch) => {
  dispatch({
    type: SAVE_VISUALIZATION_STARTED,
  });
  const res = await fbSaveVisualization(visualizationSpec);
  dispatch({
    type: SAVE_VISUALIZATION_SUCCEEDED,
    visualization: visualizationSpec,
  });
};

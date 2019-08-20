/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import {
  FETCH_PROJECTS,
  FETCH_PROJECTS_STATS,
  INVALIDATE_PROJECTS,
  REMOVE_PROJECT,
  SAVE_PROJECT_LAYOUT_STARTED,
  SAVE_PROJECT_LAYOUT_SUCCEEDED,
  SAVE_PROJECT_LAYOUT_FAILED,
  NEW_PROJECT,
  NEW_PROJECT_STARTED,
  NEW_PROJECT_SUCCEEDED,
  NEW_PROJECT_FAILED,
} from '../reducers/projects';
import {
  fbSaveProjectLayout,
  fbFetchProjects,
  fbSaveNewProject,
} from '../../libs/firebase';
// import { serverRemoveProject } from '../../libs/server-client';
import { esFetchProjectStats } from '../../libs/elasticsearch';
import { selectActiveWorkspaceId } from '../reducers/ui-workspace';
import {
  selectWorkspaceProjectId,
  selectWorkspaceLayoutName,
  selectWorkspaceUiVisualizationsIds,
  selectWorkspaceLayouts,
} from '../reducers/workspaces';
import { selectUiVisualizationVisualizationId } from '../reducers/ui-visualizations';
import { replaceItemsIds } from '../../libs/grid-utils';

export const invalidateProjects = () => ({
  type: INVALIDATE_PROJECTS,
});

// export const fetchProjects = opFetchProjects;
export const fetchProjects = createActionThunk(
  FETCH_PROJECTS,
  () => fbFetchProjects(),
);

export const fetchProjectsStats = createActionThunk(
  FETCH_PROJECTS_STATS,
  projects => esFetchProjectStats(Object.assign({}, ...Object.entries(projects).filter(([k, v]) => Boolean(v.elasticsearch)).map(([k, v]) => ({ [k]: v })))),
);

// export const removeProject = createActionThunk(
//   REMOVE_PROJECT,
//   id => dbRemoveProject(id),
// );

export const saveNewProject = project => async (dispatch) => {
  dispatch({
    type: NEW_PROJECT_STARTED,
    project,
  });
  const result = await fbSaveNewProject(project);
  if (result.success) {
    dispatch({
      type: NEW_PROJECT_SUCCEEDED,
      project: result.project,
    });
  } else {
    dispatch({
      type: NEW_PROJECT_FAILED,
      error: result.error,
    });
  }
};

export const saveOpenedProjectLayout = () => async (dispatch, getState) => {
  const state = getState();
  const workspaceId = selectActiveWorkspaceId(state);
  const projectId = selectWorkspaceProjectId(state, workspaceId);
  const uiVisualizationsIds = selectWorkspaceUiVisualizationsIds(state, workspaceId);
  const layouts = selectWorkspaceLayouts(state, workspaceId);
  const layoutName = selectWorkspaceLayoutName(state, workspaceId);
  // REPLACE "UI VISUALIZATIONS IDS" WITH "VISUALIZATIONS IDS"
  const visualizationsIds = uiVisualizationsIds
    .map(id => selectUiVisualizationVisualizationId(state, id));
  replaceItemsIds(layouts, visualizationsIds);
  dispatch({
    type: SAVE_PROJECT_LAYOUT_STARTED,
    workspaceId,
    projectId,
    visualizations: visualizationsIds,
    layouts,
    layoutName,
  });
  const result = await fbSaveProjectLayout(
    projectId,
    visualizationsIds,
    layouts,
    layoutName,
  );
  if (result.success) {
    dispatch({
      type: SAVE_PROJECT_LAYOUT_SUCCEEDED,
      projectId,
      workspaceId,
    });
  } else {
    dispatch({
      type: SAVE_PROJECT_LAYOUT_FAILED,
      error: result.error,
    });
  }
};

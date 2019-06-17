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
} from '../reducers/projects';
import {
  fbSaveProjectLayout,
  fbFetchProjects,
} from '../../libs/firebase';
import { dbRemoveProject } from '../../libs/server-client';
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
  projects => esFetchProjectStats(projects),
);

export const removeProject = createActionThunk(
  REMOVE_PROJECT,
  id => dbRemoveProject(id),
);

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

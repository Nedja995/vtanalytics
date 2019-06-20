/* eslint-disable import/prefer-default-export */
import uuidv4 from 'uuid/v4';
import {
  ADD_WORKSPACE,
  CHANGE_LAYOUTS,
  SET_PREDEFINED_LAYOUT,
  SET_PROJECT_DEFAULT_LAYOUT,
  ADD_WORKSPACE_FILTER,
  REMOVE_WORKSPACE_FILTER,
  selectWorkspaceById,
  selectWorkspaceProjectId,
} from '../reducers/workspaces';
import {
  selectActiveWorkspaceId,
} from '../reducers/ui-workspace';
import {
  updateWorkspaceUiVisualizations,
} from './ui-visualizations';
import {
  selectProjectById,
  selectProjectLayouts,
  selectProjectVisualizations,
  selectProjectLayoutName,
} from '../reducers/projects';
import {
  selectLayoutById,
} from '../reducers/layouts';
import { replaceItemsIds } from '../../libs/grid-utils';

export const changeLayouts = (workspaceId, layouts) => ({
  type: CHANGE_LAYOUTS,
  workspaceId,
  layouts,
});

export const addFilter = (workspaceId, filter) => ({
  type: ADD_WORKSPACE_FILTER,
  workspaceId,
  filter,
});

export const removeFilter = (workspaceId, filter) => ({
  type: REMOVE_WORKSPACE_FILTER,
  workspaceId,
  filter,
});

export const setPredefinedLayout = layoutId => async (dispatch, getState) => {
  const state = getState();
  const layout = selectLayoutById(state, layoutId);
  const workspaceId = selectActiveWorkspaceId(state);
  const { visualizations, layouts, name } = layout;
  const newUiVisualizationsIds = visualizations.map(() => uuidv4());
  // CREATE NEW LAYOUTS
  dispatch(
    updateWorkspaceUiVisualizations(
      workspaceId,
      visualizations,
      newUiVisualizationsIds,
      name,
    ),
  );
  replaceItemsIds(layouts, newUiVisualizationsIds);
  dispatch({
    type: SET_PREDEFINED_LAYOUT,
    workspaceId,
    layouts,
    visualizationsIds: newUiVisualizationsIds,
    layoutName: name,
  });
};

export const loadDefaultProjectLayout = () => async (dispatch, getState) => {
  console.log('loadDefaultProjectLayout');
  const state = getState();
  const workspaceId = selectActiveWorkspaceId(state);
  const projectId = selectWorkspaceProjectId(state, workspaceId);

  const visualizations = selectProjectVisualizations(state, projectId);
  const layouts = selectProjectLayouts(state, projectId);
  const layoutName = selectProjectLayoutName(state, projectId);

  const newUiVisualizationsIds = visualizations.map(() => uuidv4());
  // CREATE NEW LAYOUTS
  dispatch(
    updateWorkspaceUiVisualizations(
      workspaceId,
      visualizations,
      newUiVisualizationsIds,
      layoutName,
    ),
  );
  replaceItemsIds(layouts, newUiVisualizationsIds);
  dispatch({
    type: SET_PROJECT_DEFAULT_LAYOUT,
    workspaceId,
    layouts,
    visualizationsIds: newUiVisualizationsIds,
    layoutName,
  });
};

export const openWorkspace = id => async (dispatch, getState) => {
  const state = getState();
  const workspace = selectWorkspaceById(state, id);
  if (!workspace) {
    const project = selectProjectById(state, id);
    dispatch({
      type: ADD_WORKSPACE,
      workspaceId: id,
      projectId: project.id,
      name: project.name,
      esIndex: project.index_tweets,
      visualizations: project.visualizations,
      layouts: project.layouts,
    });
  }
};

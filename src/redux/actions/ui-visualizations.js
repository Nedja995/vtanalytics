/* eslint-disable import/prefer-default-export */
import uuidv4 from 'uuid/v4';
import {
  ADD_UI_VISUALIZATION,
  // ADD_UI_VISUALIZATIONS,
  INVALIDATE_VISUALIZATIONS_DATA,
  FETCH_VISUALIZATION_DATA_STARTED,
  FETCH_VISUALIZATION_DATA_SUCCEEDED,
  FETCH_VISUALIZATION_DATA_FAILED,
  UPDATE_WORKSPACE_UI_VISUALIZATIONS,
  selectUiVisualizationWorkspacesId,
  selectUiVisualizationVisualizationId,
} from '../reducers/ui-visualizations';
import {
  selectActiveWorkspaceId,
} from '../reducers/ui-workspace';
import {
  selectWorkspaceESIndex,
  selectWorkspaceFilters,
} from '../reducers/workspaces';
import {
  selectVisualizationById,
} from '../reducers/visualizations';
import { esFetchVisualizationData } from '../../libs/elasticsearch';

export const addUiVisualization = visualizationId => async (dispatch, getState) => {
  const state = getState();
  const workspaceId = selectActiveWorkspaceId(state);
  dispatch({
    type: ADD_UI_VISUALIZATION,
    id: uuidv4(),
    workspaceId,
    visualizationId,
  });
};

export const updateWorkspaceUiVisualizations = (
  workspaceId,
  visualizationsIds,
  newUiVisualizationsIds,
  layoutName,
) => ({
  type: UPDATE_WORKSPACE_UI_VISUALIZATIONS,
  workspaceId,
  visualizationsIds,
  newUiVisualizationsIds,
  layoutName,
});

export const fetchVisualizationData = id => async (dispatch, getState) => {
  dispatch({
    type: FETCH_VISUALIZATION_DATA_STARTED,
    id,
  });
  const state = getState();
  const workspaceId = selectUiVisualizationWorkspacesId(state, id);
  const esIndex = selectWorkspaceESIndex(state, workspaceId);
  const visualizationId = selectUiVisualizationVisualizationId(state, id);
  const visualization = selectVisualizationById(state, visualizationId);
  const filters = selectWorkspaceFilters(state, workspaceId);
  const response = await esFetchVisualizationData(esIndex, visualization, filters);
  if (response.success) {
    // visSpec
    dispatch({
      type: FETCH_VISUALIZATION_DATA_SUCCEEDED,
      id,
      payload: response.data,
    });
  } else {
    dispatch({
      type: FETCH_VISUALIZATION_DATA_FAILED,
      id,
      error: response.error,
    });
  }
};

export const invalidateVisualizationsDataByWorkspaceId = workspaceId => ({
  type: INVALIDATE_VISUALIZATIONS_DATA,
  workspaceId,
});

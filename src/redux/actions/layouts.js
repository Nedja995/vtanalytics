
/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';

import {
  FETCH_LAYOUTS,
  INVALIDATE_LAYOUTS,
  SAVE_NEW_LAYOUT,
  SAVE_NEW_LAYOUT_SUCCEEDED,
} from '../reducers/layouts';
import { 
  fbFetchLayouts,
  fbSaveNewLayout,
} from '../../libs/firebase';
import {
  selectWorkspaceById,
  selectWorkspaceLayouts,
  selectWorkspaceVisualizationsList,
} from '../reducers/workspaces';
import {
  selectUiVisualizationsByIds,
  selectUiVisualizationVisualizationId,
  selectUiVisualizationsVisualizationsIds,
} from '../reducers/ui-visualizations';
import {
  selectActiveWorkspaceId,
} from '../reducers/ui-workspace';

export const fetchLayouts = createActionThunk(
  FETCH_LAYOUTS,
  async () => fbFetchLayouts(),
);

export const invalidateLayouts = () => ({
  type: INVALIDATE_LAYOUTS,
});

export const saveNewLayout = name => async (dispatch, getState) => {
  dispatch({
    type: SAVE_NEW_LAYOUT,
  });
  const state = getState();
  const activeWorkspaceId = selectActiveWorkspaceId(state);
  const uiVisualizationsIds = selectWorkspaceVisualizationsList(state, activeWorkspaceId);
  const visualizationsIds = uiVisualizationsIds.map(id => selectUiVisualizationVisualizationId(state, id));
  const layouts = selectWorkspaceLayouts(state, activeWorkspaceId);
  // const visualizationsIds = selectUiVisualizationsVisualizationsIds(state, uiVisualizationsIds);
  // const openedProject = selectOpenedProject(state);
  console.log(activeWorkspaceId);
  console.log(name);
  console.log(uiVisualizationsIds);
  console.log(visualizationsIds);
  const res = await fbSaveNewLayout(
    name,
    visualizationsIds,
    layouts,
  );
  dispatch({
    type: SAVE_NEW_LAYOUT_SUCCEEDED,
  });
  dispatch(invalidateLayouts());
};

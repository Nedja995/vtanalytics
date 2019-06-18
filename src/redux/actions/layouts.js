
/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';

import {
  FETCH_LAYOUTS,
  INVALIDATE_LAYOUTS,
  SAVE_NEW_LAYOUT_STARTED,
  SAVE_NEW_LAYOUT_SUCCEEDED,
  SAVE_NEW_LAYOUT_FAILED,
} from '../reducers/layouts';
import {
  selectWorkspaceLayouts,
  selectWorkspaceVisualizationsList,
} from '../reducers/workspaces';
import { selectUiVisualizationVisualizationId } from '../reducers/ui-visualizations';
import { selectActiveWorkspaceId } from '../reducers/ui-workspace';
import {
  fbFetchLayouts,
  fbSaveNewLayout,
} from '../../libs/firebase';

export const fetchLayouts = createActionThunk(
  FETCH_LAYOUTS,
  async () => fbFetchLayouts(),
);

export const invalidateLayouts = () => ({
  type: INVALIDATE_LAYOUTS,
});

export const saveNewLayout = name => async (dispatch, getState) => {
  dispatch({
    type: SAVE_NEW_LAYOUT_STARTED,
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
  if (res.success) {
    dispatch({
      type: SAVE_NEW_LAYOUT_SUCCEEDED,
    });
    dispatch(
      invalidateLayouts(),
    );
  } else {
    dispatch({
      type: SAVE_NEW_LAYOUT_FAILED,
      error: res.error,
    });
  }
};

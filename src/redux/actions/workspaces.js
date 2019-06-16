/* eslint-disable import/prefer-default-export */
import uuidv4 from 'uuid/v4';
import {
  ADD_WORKSPACE,
  OPEN_WORKSPACE,
  CHANGE_LAYOUTS,
  SET_PREDEFINED_LAYOUT,
  selectWorkspaceById,
} from '../reducers/workspaces';
import {
  selectActiveWorkspaceId,
} from '../reducers/ui-workspace';
// import {
//   ADD_UI_VISUALIZATIONS,
// } from '../reducers/ui-visualizations';
import {
  updateWorkspaceUiVisualizations,
} from './ui-visualizations';
import {
  selectProjectById,
} from '../reducers/projects';
import {
  selectLayoutById,
} from '../reducers/layouts';

export const changeLayouts = (workspaceId, layouts) => ({
  type: CHANGE_LAYOUTS,
  workspaceId,
  layouts,
});

export const setPredefinedLayouts = layoutId => async (dispatch, getState) => {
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
  // Update layout with new ids
  if ('lg' in layouts) {
    Object.keys(layouts.lg).map((id, i) => {
      if (i >= newUiVisualizationsIds.length) {
        console.warn('Not enough newUiVisualizationsIds for lg layout');
      } else {
        layouts.lg[id].i = newUiVisualizationsIds[i];
      }
    });
  }
  if ('md' in layouts) {
    Object.keys(layouts.md).map((id, i) => {
      if (i >= newUiVisualizationsIds.length) {
        console.warn('Not enough newUiVisualizationsIds for md layout');
      } else {
        layouts.md[id].i = newUiVisualizationsIds[i];
      }
    });
  }
  if ('sm' in layouts) {
    Object.keys(layouts.sm).map((id, i) => {
      if (i >= newUiVisualizationsIds.length) {
        console.warn('Not enough newUiVisualizationsIds for sm layout');
      } else {
        layouts.sm[id].i = newUiVisualizationsIds[i];
      }
    });
  }
  if ('xs' in layouts) {
    Object.keys(layouts.xs).map((id, i) => {
      if (i >= newUiVisualizationsIds.length) {
        console.warn('Not enough newUiVisualizationsIds for xs layout');
      } else {
        layouts.xs[id].i = newUiVisualizationsIds[i];
      }
    });
  }
  dispatch({
    type: SET_PREDEFINED_LAYOUT,
    workspaceId,
    layouts,
    visualizationsIds: newUiVisualizationsIds,
    layoutName: name,
  });
};


export const openWorkspace = id => async (dispatch, getState) => {
  const state = getState();
  const workspace = selectWorkspaceById(state, id);
  if (!workspace) {
    const project = selectProjectById(state, id);
    dispatch({
      type: ADD_WORKSPACE,
      id,
      projectId: project.id,
      name: project.name,
      esIndex: project.index_tweets,
      visualizations: project.visualizations,
      layouts: project.layouts,
    });
  }
};

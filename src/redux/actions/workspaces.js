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

// export const openWorkspace = id => async (dispatch, getState) => {
//   const state = getState();
//   const project = selectProjectById(state, id);
//   dispatch({
//     type: OPEN_WORKSPACE,
//     id,
//   });
// };
// export function addWorkspace(text) {
//   return { 
//     type: ADD_WORKSPACE, text, id: (nextId++).toString() }
// };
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
  dispatch(
    updateWorkspaceUiVisualizations(
      workspaceId,
      visualizations,
      newUiVisualizationsIds,
    ),
  );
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
    // if(project.visualizations) {
    //   dispatch({
    //     type: ADD_UI_VISUALIZATIONS,
    //     id,
    //     projectId: project.id,
    //     name: project.name,
    //     esIndex: project.index_tweets,
    //     visualizations: project.visualizations,
    //     layouts: project.layouts,
    //   });
    // }
  }
  // dispatch({
  //   type: OPEN_WORKSPACE,
  //   id,
  // });
};

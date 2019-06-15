import {
  SET_ACTIVE_WORKSPACE,
  OPEN_ADD_VISUALIZATION_MODAL,
  CLOSE_ADD_VISUALIZATION_MODAL,
  OPEN_CHANGE_LAYOUT_MODAL,
  CLOSE_CHANGE_LAYOUT_MODAL,
  OPEN_SAVE_LAYOUT_MODAL,
  CLOSE_SAVE_LAYOUT_MODAL,
  ENABLE_WORKSPACE_EDIT_MODE,
  DISABLE_WORKSPACE_EDIT_MODE,
  ENABLE_WORKSPACE_EDIT_RESIZABLE,
  DISABLE_WORKSPACE_EDIT_RESIZABLE,
  ENABLE_WORKSPACE_EDIT_DRAGGABLE,
  DISABLE_WORKSPACE_EDIT_DRAGGABLE,
} from '../reducers/ui-workspace';
// import {
//   selectWorkspaceById,
// } from '../reducers/workspaces';
// import {
//   selectProjectById,
// } from '../reducers/projects';

export const setActiveWorkspace = id => async dispatch => dispatch({
  type: SET_ACTIVE_WORKSPACE,
  id,
});


// export const setActiveWorkspace = projectId => async (dispatch, getState) => {
//   const state = getState();
//   const workspace = selectWorkspaceById(state, projectId);
//   if (workspace) {
//     dispatch({
//       type: SET_ACTIVE_WORKSPACE,
//       id: projectId,
//     });
//   } else {
//     const project = selectProjectById(state, projectId);
//     dispatch(
      
//     );
//   }
// };

export const openAddVisualizationModal = () => ({
  type: OPEN_ADD_VISUALIZATION_MODAL,
});

export const closeAddVisualizationModal = () => ({
  type: CLOSE_ADD_VISUALIZATION_MODAL,
});

export const openChangeLayoutModal = () => ({
  type: OPEN_CHANGE_LAYOUT_MODAL,
});

export const closeChangeLayoutModal = () => ({
  type: CLOSE_CHANGE_LAYOUT_MODAL,
});

export const openSaveLayoutModal = () => ({
  type: OPEN_SAVE_LAYOUT_MODAL,
});

export const closeSaveLayoutModal = () => ({
  type: CLOSE_SAVE_LAYOUT_MODAL,
});

export const enableEditMode = () => ({
  type: ENABLE_WORKSPACE_EDIT_MODE,
});
export const disableEditMode = () => ({
  type: DISABLE_WORKSPACE_EDIT_MODE,
});

export const enableEditIsResizable = () => ({
  type: ENABLE_WORKSPACE_EDIT_RESIZABLE,
});
export const disableEditIsResizable = () => ({
  type: DISABLE_WORKSPACE_EDIT_RESIZABLE,
});

export const enableEditIsDraggable = () => ({
  type: ENABLE_WORKSPACE_EDIT_DRAGGABLE,
});

export const disableEditIsDraggable = () => ({
  type: DISABLE_WORKSPACE_EDIT_DRAGGABLE,
});

/* eslint-disable import/prefer-default-export */
import { createSelector } from 'reselect';

// import selectWorkspaces from './workspaces';

export const SET_ACTIVE_WORKSPACE = 'ui/workspace/set_active';
export const OPEN_ADD_VISUALIZATION_MODAL = 'OPEN_ADD_VISUALIZATION_MODAL';
export const CLOSE_ADD_VISUALIZATION_MODAL = 'CLOSE_ADD_VISUALIZATION_MODAL';
export const ENABLE_WORKSPACE_EDIT_MODE = 'ENABLE_WORKSPACE_EDIT_MODE';
export const DISABLE_WORKSPACE_EDIT_MODE = 'DISABLE_WORKSPACE_EDIT_MODE';
export const ENABLE_WORKSPACE_EDIT_RESIZABLE = 'ENABLE_WORKSPACE_EDIT_RESIZABLE';
export const DISABLE_WORKSPACE_EDIT_RESIZABLE = 'DISABLE_WORKSPACE_EDIT_RESIZABLE';
export const ENABLE_WORKSPACE_EDIT_DRAGGABLE = 'ENABLE_WORKSPACE_EDIT_DRAGGABLE';
export const DISABLE_WORKSPACE_EDIT_DRAGGABLE = 'DISABLE_WORKSPACE_EDIT_DRAGGABLE';
export const OPEN_CHANGE_LAYOUT_MODAL = 'OPEN_CHANGE_LAYOUT_MODAL';
export const CLOSE_CHANGE_LAYOUT_MODAL = 'CLOSE_CHANGE_LAYOUT_MODAL';
export const OPEN_SAVE_LAYOUT_MODAL = 'OPEN_SAVE_LAYOUT_MODAL';
export const CLOSE_SAVE_LAYOUT_MODAL = 'CLOSE_SAVE_LAYOUT_MODAL';

// const emptyArray = [];
// const emptyObject = {};

const initialState = {
  activeWorkspaceId: '',
  showAddVisualizationModal: false,
  showSaveLayoutModal: false,
  showChangeLayoutModal: false,
  errorMessage: '',
  editMode: false,
  editIsDraggable: false,
  editIsResizable: false,
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_ACTIVE_WORKSPACE:
      return {
        ...state,
        activeWorkspaceId: action.id,
      };
    case OPEN_ADD_VISUALIZATION_MODAL:
      return {
        ...state,
        showAddVisualizationModal: true,
      };
    case CLOSE_ADD_VISUALIZATION_MODAL:
      return {
        ...state,
        showAddVisualizationModal: false,
      };
    case OPEN_CHANGE_LAYOUT_MODAL:
      return {
        ...state,
        showChangeLayoutModal: true,
      };
    case CLOSE_CHANGE_LAYOUT_MODAL:
      return {
        ...state,
        showChangeLayoutModal: false,
      };
    case OPEN_SAVE_LAYOUT_MODAL:
      return {
        ...state,
        showSaveLayoutModal: true,
      };
    case CLOSE_SAVE_LAYOUT_MODAL:
      return {
        ...state,
        showSaveLayoutModal: false,
      };
    case ENABLE_WORKSPACE_EDIT_MODE:
      return {
        ...state,
        editMode: true,
        editIsDraggable: true,
        editIsResizable: true,
      };
    case DISABLE_WORKSPACE_EDIT_MODE:
      return {
        ...state,
        editMode: false,
        editIsDraggable: false,
        editIsResizable: false,
      };
    case ENABLE_WORKSPACE_EDIT_DRAGGABLE:
      return {
        ...state,
        editIsDraggable: true,
      };
    case DISABLE_WORKSPACE_EDIT_DRAGGABLE:
      return {
        ...state,
        editIsDraggable: false,
      };
    case ENABLE_WORKSPACE_EDIT_RESIZABLE:
      return {
        ...state,
        editIsResizable: true,
      };
    case DISABLE_WORKSPACE_EDIT_RESIZABLE:
      return {
        ...state,
        editIsResizable: false,
      };
    default:
      return state;
  }
};

/*
 * UI-WORKSPACE
 */
export const selectUiWorkspace = state => state.uiWorkspace;

export const selectActiveWorkspaceId = createSelector(
  [selectUiWorkspace],
  uiWorkspace => uiWorkspace.activeWorkspaceId,
);

export const selectIsEditMode = createSelector(
  [selectUiWorkspace],
  uiWorkspace => uiWorkspace.editMode,
);

export const selectIsDraggable = createSelector(
  [selectUiWorkspace],
  uiWorkspace => uiWorkspace.editIsDraggable,
);

export const selectIsResizable = createSelector(
  [selectUiWorkspace],
  uiWorkspace => uiWorkspace.editIsResizable,
);
export const selectShowAddVisualizationModal = createSelector(
  [selectUiWorkspace],
  uiWorkspace => uiWorkspace.showAddVisualizationModal,
);
export const selectShowSaveLayoutModal = createSelector(
  [selectUiWorkspace],
  uiWorkspace => uiWorkspace.showSaveLayoutModal,
);
export const selectShowChangeLayoutModal = createSelector(
  [selectUiWorkspace],
  uiWorkspace => uiWorkspace.showChangeLayoutModal,
);

export const showAddVisualizationModal = createSelector(
  [selectUiWorkspace],
  workspaces => workspaces.showAddVisualizationModal,
);

/* eslint-disable import/prefer-default-export */
import { createSelector } from 'reselect';
import createCachedSelector from 're-reselect';
import _ from 'lodash';
import { ADD_UI_VISUALIZATION } from './ui-visualizations';
import { addItemToLayouts } from '../../libs/grid-utils';

export const ADD_WORKSPACE = 'ADD_WORKSPACE';
export const NEW_WORKSPACE = 'workspaces/new';
export const OPEN_WORKSPACE = 'workspaces/open';
export const CHANGE_LAYOUTS = 'CHANGE_LAYOUTS';
export const SET_PREDEFINED_LAYOUT = 'SET_PREDEFINED_LAYOUT';

const emptyArray = [];
const emptyObject = {};
const emptyString = '';

const initialState = {
  byId: emptyObject,
};

const initialById = {};

const initialWorkspace = {
  id: emptyString,
  projectId: emptyString,
  visualizations: emptyArray,
  layouts: emptyObject,
  layoutName: emptyString,
  elasticsearch: emptyString,
  esIndex: emptyString,
};


const workspace = (state = initialWorkspace, action) => {
  switch (action.type) {
    case ADD_WORKSPACE:
      return {
        ...state,
        id: action.id,
        projectId: action.projectId,
        elasticsearch: action.elasticsearch,
        esIndex: action.esIndex,
        name: action.name,
      };
    case ADD_UI_VISUALIZATION:
      return {
        ...state,
        visualizations: _.union(
          state.visualizations,
          [action.id],
        ),
        layouts: addItemToLayouts(state.layouts, {
          i: action.id,
        }),
      };
    case CHANGE_LAYOUTS:
      return {
        ...state,
        layouts: action.layouts,
      };
    case SET_PREDEFINED_LAYOUT:
      return {
        ...state,
        layouts: action.layouts,
        visualizations: action.visualizationsIds,
        layoutName: action.layoutName,
      };
    default:
      return state;
  }
};

const byId = (state = initialById, action) => {
  switch (action.type) {
    case CHANGE_LAYOUTS:
    case SET_PREDEFINED_LAYOUT:
    case ADD_UI_VISUALIZATION:
      return {
        ...state,
        [action.workspaceId]:
          workspace(state[action.workspaceId], action),
      };
    case OPEN_WORKSPACE:
    case ADD_WORKSPACE:
      return {
        ...state,
        [action.id]: workspace(state[action.id], action),
      };
    default:
      return state;
  }
};

export const reducer = (state = initialState, action) => ({
  byId: byId(state.byId, action, state),
});

/*
 * SELECTORS
 */
export const selectWorkspaces = state => state.workspaces;

export const selectWorkspacesList = createSelector(
  [selectWorkspaces],
  workspaces => Object.keys(workspaces.byId)
    .map(k => ({ ...workspaces.byId[k], id: k })),
);
// export const selectWorkspaceById = (state, id) => {
//   const workspaces = selectWorkspaces(state);
//   return workspaces.byId[id];
// };

export const selectWorkspaceById = createCachedSelector(
  selectWorkspaces,
  (state, id) => id,
  (workspaces, id) => (id in workspaces.byId
    ? workspaces.byId[id] : undefined),
)(
  (state, id) => id,
);

export const selectWorkspaceProjectId = createCachedSelector(
  selectWorkspaces,
  (state, id) => id,
  (workspaces, id) => workspaces.byId[id].projectId,
)(
  (state, id) => id,
);

export const selectWorkspaceVisualizations = createCachedSelector(
  selectWorkspaces,
  (state, id) => id,
  (workspaces, id) => workspaces.byId[id].visualizations,
)(
  (state, id) => id,
);

export const selectWorkspaceVisualizationsList = createCachedSelector(
  selectWorkspaces,
  (state, id) => id,
  (workspaces, id) => {
    const { visualizations } = workspaces.byId[id];
    if (visualizations) {
      return Object.keys(visualizations).map(k => visualizations[k]);
    }
    return [];
  },
)(
  (state, id) => id,
);

export const selectWorkspaceLayouts = createCachedSelector(
  selectWorkspaces,
  (state, id) => id,
  (workspaces, id) => workspaces.byId[id].layouts,
)(
  (state, id) => id,
);

export const selectWorkspaceESIndex = createCachedSelector(
  selectWorkspaces,
  (state, id) => id,
  (workspaces, id) => workspaces.byId[id].esIndex,
)(
  (state, id) => id,
);

export const selectWorkspaceLayoutName = createCachedSelector(
  selectWorkspaces,
  (state, id) => id,
  (workspaces, id) => workspaces.byId[id].layoutName,
)(
  (state, id) => id,
);

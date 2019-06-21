/* eslint-disable import/prefer-default-export */
import { createSelector } from 'reselect';
import createCachedSelector from 're-reselect';
import _ from 'lodash';
import { ADD_UI_VISUALIZATION } from './ui-visualizations';
import { addItemToLayouts } from '../../libs/grid-utils';

export const ADD_WORKSPACE = 'ADD_WORKSPACE';
export const SET_WORKSPACE = 'SET_WORKSPACE';
export const SET_WORKSPACE_FAILED = 'SET_WORKSPACE_FAILED';
export const NEW_WORKSPACE = 'NEW_WORKSPACE';
export const CHANGE_LAYOUTS = 'CHANGE_LAYOUTS';
export const SET_PREDEFINED_LAYOUT = 'SET_PREDEFINED_LAYOUT';
export const SET_PROJECT_DEFAULT_LAYOUT = 'SET_PROJECT_DEFAULT_LAYOUT';

export const ADD_WORKSPACE_FILTER = 'ADD_WORKSPACE_FILTER';
export const REMOVE_WORKSPACE_FILTER = 'REMOVE_WORKSPACE_FILTER';

const initialById = {};

const initialState = {
  byId: initialById,
};
// const initialFilters = [
//   {
//     name: 'UserFilter',
//     value: 'someUsername',
//   },
// ];

const initialWorkspace = {
  id: '',
  projectId: '',
  uiVisualizationsIds: [],
  layouts: {},
  layoutName: '',
  elasticsearch: '',
  esIndex: '',
  projectName: undefined,
  filters: [],
};

const addFilter = (filters, filter) => {
  const newFilters = [
    ...filters,
  ];
  if (filter.name === 'daterange') {
    if (_.find(newFilters, i => i.name === filter.name)) {
      const index = _.findIndex(newFilters, i => i.name === filter.name);
      if (index > -1) {
        newFilters.splice(index, 1, filter);
      }
      return [
        ...newFilters,
      ];
    }
  }
  if (!_.find(filters, filter)) {
    return [
      ...filters,
      filter,
    ];
  }
  return filters;
};

const removeDaterange = (filters) => {
  const index = _.findIndex(filters, i => i.name === 'daterange');
  if (index > -1) {
    filters.splice(index, 1);
  }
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
        projectName: action.name,
      };
    case ADD_UI_VISUALIZATION:
      return {
        ...state,
        uiVisualizationsIds: _.union(
          state.uiVisualizationsIds,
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
    case SET_PROJECT_DEFAULT_LAYOUT:
    case SET_PREDEFINED_LAYOUT:
      return {
        ...state,
        layouts: action.layouts,
        uiVisualizationsIds: action.visualizationsIds,
        layoutName: action.layoutName,
      };
    case ADD_WORKSPACE_FILTER:
      return {
        ...state,
        filters: addFilter(state.filters, action.filter),
      };
    case REMOVE_WORKSPACE_FILTER:
      const filters = [...state.filters];
      if (action.name === 'daterange') {
        removeDaterange(filters);
      } else {
        const index = _.findIndex(filters,
          i => i.name === action.filter.name && _.isEqual(i.value, action.filter.value));
        console.log(index);
        if (index > -1) {
          filters.splice(index, 1);
        }
        console.log(filters);
      }
      return {
        ...state,
        filters,
      };
    default:
      return state;
  }
};

const byId = (state = initialById, action) => {
  switch (action.type) {
    case ADD_WORKSPACE:
    case CHANGE_LAYOUTS:
    case SET_PREDEFINED_LAYOUT:
    case ADD_UI_VISUALIZATION:
    case SET_PROJECT_DEFAULT_LAYOUT:
    case ADD_WORKSPACE_FILTER:
    case REMOVE_WORKSPACE_FILTER:
      return {
        ...state,
        [action.workspaceId]: workspace(state[action.workspaceId], action),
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
    ? { ...workspaces.byId[id], id } : undefined),
)(
  (state, id) => id,
);

export const selectWorkspaceByProjectName = createCachedSelector(
  selectWorkspaces,
  (state, name) => name,
  (workspaces, name) => {
    let ret;
    Object.keys(workspaces.byId).map((id) => {
      if (workspaces.byId[id].projectName === name) {
        ret = { ...workspaces.byId[id], id };
      }
    });
    return ret;
  },
)(
  (state, name) => name,
);

export const selectWorkspaceProjectId = createCachedSelector(
  selectWorkspaces,
  (state, id) => id,
  (workspaces, id) => workspaces.byId[id].projectId,
)(
  (state, id) => id,
);

export const selectWorkspaceUiVisualizationsIds = createCachedSelector(
  selectWorkspaces,
  (state, id) => id,
  (workspaces, id) => workspaces.byId[id].uiVisualizationsIds,
)(
  (state, id) => id,
);

export const selectWorkspaceVisualizationsList = createCachedSelector(
  selectWorkspaces,
  (state, id) => id,
  (workspaces, id) => {
    const { uiVisualizationsIds } = workspaces.byId[id];
    if (uiVisualizationsIds) {
      return Object.keys(uiVisualizationsIds).map(k => uiVisualizationsIds[k]);
    }
    return [];
  },
)(
  (state, id) => id,
);

export const selectWorkspaceFilters = createCachedSelector(
  selectWorkspaces,
  (state, id) => id,
  (workspaces, id) => workspaces.byId[id].filters,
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

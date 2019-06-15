/* eslint-disable no-case-declarations */
/* eslint-disable no-param-reassign */
/* eslint-disable import/prefer-default-export */
// import uuidv4 from 'uuid/v4';
import _ from 'lodash';
// import { createSelector } from 'reselect';
import createCachedSelector from 're-reselect';

export const ADD_UI_VISUALIZATION = 'ADD_UI_VISUALIZATION';
export const ADD_UI_VISUALIZATIONS = 'ADD_UI_VISUALIZATIONS';

export const FETCH_VISUALIZATION_DATA = 'FETCH_VISUALIZATION_DATA';
export const FETCH_VISUALIZATION_DATA_STARTED = 'FETCH_VISUALIZATION_DATA_STARTED';
export const FETCH_VISUALIZATION_DATA_SUCCEEDED = 'FETCH_VISUALIZATION_DATA_SUCCEEDED';
export const INVALIDATE_VISUALIZATION_DATA = 'INVALIDATE_VISUALIZATION_DATA';
export const INVALIDATE_VISUALIZATIONS_DATA = 'INVALIDATE_VISUALIZATIONS_DATA';

export const UPDATE_WORKSPACE_UI_VISUALIZATIONS = 'UPDATE_WORKSPACE_UI_VISUALIZATIONS';

// const emptyArray = [];
// const emptyObject = {};

const initialById = {};

const initialState = {
  byId: initialById,
};

const initialUIVisualization = {
  id: '',
  visualizationId: '',
  workspaceId: '',
  data: [],
  didInvalidate: false,
  isFetching: false,
  error: '',
};


const uiVisualization = (state = initialUIVisualization, action) => {
  console.log(state);
  switch (action.type) {
    case ADD_UI_VISUALIZATION:
      return {
        ...state,
        id: action.id,
        visualizationId: action.visualizationId,
        workspaceId: action.workspaceId,
      };
    case INVALIDATE_VISUALIZATION_DATA:
      return {
        ...state,
        didInvalidate: true,
      };
    case FETCH_VISUALIZATION_DATA_STARTED:
      return {
        ...state,
        didInvalidate: false,
        isFetching: true,
      };
    case FETCH_VISUALIZATION_DATA_SUCCEEDED:
      return {
        ...state,
        isFetching: false,
        data: action.payload,
      };
    default:
      return state;
  }
};

const invalidateByIds = (state, ids) => {
  // eslint-disable-next-line array-callback-return
  Object.keys(state).map((k) => {
    if (k in ids) {
      state[k] = {
        ...state[k],
        didInvalidate: true,
      };
    }
  });
  return state;
};
const invalidateByWorkspaceId = (state, workspaceId) => {
  // eslint-disable-next-line array-callback-return
  Object.keys(state).map((k) => {
    if (state[k].workspaceId === workspaceId) {
      state[k] = {
        ...state[k],
        didInvalidate: true,
      };
    }
  });
  return state;
};


const byId = (state = initialById, action) => {
  switch (action.type) {
    case ADD_UI_VISUALIZATION:
      return {
        ...state,
        [action.id]: uiVisualization(state[action.id], { id: action.id, ...action }),
      };
    // case ADD_UI_VISUALIZATIONS:
    //   // eslint-disable-next-line array-callback-return
    //   Object.keys(action.payload).map((k) => {
    //     // eslint-disable-next-line no-param-reassign
    //     action.payload[k] = {
    //       ...action.payload[k],
    //       ...initialUIVisualization,
    //     };
    //   });
    //   return action.payload;
    case INVALIDATE_VISUALIZATION_DATA:
    case FETCH_VISUALIZATION_DATA_STARTED:
    case FETCH_VISUALIZATION_DATA_SUCCEEDED:
      return {
        ...state,
        [action.id]: uiVisualization(state[action.id], action),
      };
    case INVALIDATE_VISUALIZATIONS_DATA:
      if (action.ids) {
        return invalidateByIds(state, action.ids);
      }
      return invalidateByWorkspaceId(state, action.workspaceId);
    default:
      return state;
  }
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_UI_VISUALIZATION:
    case ADD_UI_VISUALIZATIONS:
    case INVALIDATE_VISUALIZATION_DATA:
    case FETCH_VISUALIZATION_DATA_STARTED:
    case FETCH_VISUALIZATION_DATA_SUCCEEDED:
    case INVALIDATE_VISUALIZATIONS_DATA:
      return {
        ...state,
        byId: byId(state.byId, action),
      };
    case UPDATE_WORKSPACE_UI_VISUALIZATIONS:
      // eslint-disable-next-line no-case-declarations
      const { workspaceId, newUiVisualizationsIds, visualizationsIds } = action;
      if (newUiVisualizationsIds.length !== visualizationsIds.length) {
        console.error('Error in reducer. Bad param newUiVisualizationsIds');
        return state;
      }
      // eslint-disable-next-line consistent-return
      const visualizationsKeys = Object.keys(state.byId).map((key) => {
        if (state.byId[key].workspaceId === workspaceId) {
          return key;
        }
      });
      // REMOVE EXISTING UI VISUALIZATIONS
      state.byId = {
        ...visualizationsKeys,
        ...state.byId,
      };
      // ADD NEW UI VISUALIZATIONS
      // eslint-disable-next-line array-callback-return
      newUiVisualizationsIds.map((newId, i) => {
        state.byId[newId] = uiVisualization(state.byId[newId], {
          type: ADD_UI_VISUALIZATION,
          id: newId,
          workspaceId,
          visualizationId: visualizationsIds[i],
        });
      });
      return state;
    default:
      return state;
  }
};


/*
 * SELECTORS
 */
export const selectUiVisualizations = state => state.uiVisualizations;

export const selectUiVisualizationsByIds = createCachedSelector(
  selectUiVisualizations,
  (state, ids) => ids,
  (uiVisualizations, ids) => _.pick(uiVisualizations.byId, ids),
)(
  (state, ids) => ids,
);

// export const selectUiVisualizationsKeyByWorkspaceIds = (state, workspaceId) => {
//   const uiVisualizations = selectUiVisualizations(state);
//   return Object.keys(uiVisualizations.byId).map((key) => {
//     if (uiVisualizations.byId[key].workspaceId === workspaceId) {
//       return key;
//     }
//   });
// };

export const selectUiVisualizationDidInvalidate = createCachedSelector(
  selectUiVisualizations,
  (state, id) => id,
  (uiVisualizations, id) => uiVisualizations.byId[id].didInvalidate,
)(
  (state, id) => id,
);

export const selectUiVisualizationIsFetching = createCachedSelector(
  selectUiVisualizations,
  (state, id) => id,
  (uiVisualizations, id) => uiVisualizations.byId[id].isFetching,
)(
  (state, id) => id,
);

export const selectUiVisualizationVisualizationId = createCachedSelector(
  selectUiVisualizations,
  (state, id) => id,
  (uiVisualizations, id) => uiVisualizations.byId[id].visualizationId,
)(
  (state, id) => id,
);


export const selectUiVisualizationWorkspacesId = createCachedSelector(
  selectUiVisualizations,
  (state, id) => id,
  (uiVisualizations, id) => uiVisualizations.byId[id].workspaceId,
)(
  (state, id) => id,
);

export const selectUiVisualizationData = createCachedSelector(
  selectUiVisualizations,
  (state, id) => id,
  (uiVisualizations, id) => uiVisualizations.byId[id].data,
)(
  (state, id) => id,
);

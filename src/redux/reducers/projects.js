/* eslint-disable import/prefer-default-export */
import { createSelector } from 'reselect';
import createCachedSelector from 're-reselect';
// import _ from 'lodash';

export const ADD_PROJECT = 'ADD_PROJECT';
export const EDIT_PROJECT = 'EDIT_PROJECT';

export const INVALIDATE_PROJECTS = 'INVALIDATE_PROJECTS';
export const FETCH_PROJECTS = 'FETCH_PROJECTS'; // async
export const FETCH_PROJECTS_STARTED = 'FETCH_PROJECTS_STARTED';
export const FETCH_PROJECTS_SUCCEEDED = 'FETCH_PROJECTS_SUCCEEDED';
export const FETCH_PROJECTS_FAILED = 'FETCH_PROJECTS_FAILED';

export const FETCH_PROJECTS_STATS = 'FETCH_PROJECTS_STATS';// async
export const FETCH_PROJECTS_STATS_STARTED = 'FETCH_PROJECTS_STATS_STARTED';// async
export const FETCH_PROJECTS_STATS_SUCCEEDED = 'FETCH_PROJECTS_STATS_SUCCEEDED';
export const FETCH_PROJECTS_STATS_FAILED = 'FETCH_PROJECTS_STATS_FAILED';

export const REMOVE_PROJECT = 'REMOVE_PROJECT';
export const REMOVE_PROJECT_SUCCEEDED = 'REMOVE_PROJECT_SUCCEEDED';

export const SAVE_PROJECT_LAYOUT_STARTED = 'SAVE_PROJECT_LAYOUT_STARTED';
export const SAVE_PROJECT_LAYOUT_SUCCEEDED = 'SAVE_PROJECT_LAYOUT_SUCCEEDED';
export const SAVE_PROJECT_LAYOUT_FAILED = 'SAVE_PROJECT_LAYOUT_FAILED';

export const NEW_PROJECT = 'NEW_PROJECT';
export const NEW_PROJECT_STARTED = 'NEW_PROJECT_STARTED';
export const NEW_PROJECT_SUCCEEDED = 'NEW_PROJECT_SUCCEEDED';
export const NEW_PROJECT_FAILED = 'NEW_PROJECT_FAILED';

const initialState = {
  byId: {},
  didInvalidate: true,
  isFetching: false,
  isFetchingStats: false,
  isSaving: false,
};

const initialById = {};

const initialProject = {
  id: '',
  name: '',
  elasticsearch: '',
  index_tweets: '',
  visualizations: [],
  layouts: {},
  layoutName: 'Custom',
  error: '',
};

const project = (state = initialProject, action) => {
  switch (action.type) {
    case ADD_PROJECT:
      return {
        ...state,
        ...action.payload,
      };
    case EDIT_PROJECT:
      return {
        ...state,
        ...action.payload,
      };
    default:
      return state;
  }
};

const byId = (state = initialById, action) => {
  switch (action.type) {
    case FETCH_PROJECTS_SUCCEEDED:
      // eslint-disable-next-line array-callback-return
      Object.keys(action.payload).map((id) => {
        // eslint-disable-next-line no-param-reassign
        state[id] = project(state[id], {
          type: ADD_PROJECT,
          payload: {
            ...action.payload[id],
            error: '',
          },
        });
      });
      return state;
    case FETCH_PROJECTS_STATS_SUCCEEDED:
      Object.keys(action.payload).map((id) => {
        state[id] = project(state[id], {
          type: EDIT_PROJECT,
          payload: {
            ...action.payload[id],
            error: '',
          },
        });
      });
      return state;
    case NEW_PROJECT_SUCCEEDED:
      return {
        ...state,
        [project.id]: project(state[project.id], action),
      };
    default:
      return state;
  }
};
/*
 * REDUCER
 */
export const reducer = (state = initialState, action) => {
  // console.log(action);
  switch (action.type) {
    case INVALIDATE_PROJECTS:
      return {
        ...state,
        didInvalidate: true,
      };
    case FETCH_PROJECTS_STARTED:
      return {
        ...state,
        isFetching: true,
        didInvalidate: false,
      };
    case FETCH_PROJECTS_FAILED:
    case FETCH_PROJECTS_SUCCEEDED:
      return {
        ...state,
        isFetching: false,
        byId: byId(state.byId, action),
      };
    case FETCH_PROJECTS_STATS_STARTED:
      return {
        ...state,
        isFetchingStats: true,
        didInvalidate: false,
      };
    case FETCH_PROJECTS_STATS_SUCCEEDED:
      return {
        ...state,
        isFetchingStats: false,
        byId: byId(state.byId, action),
      };
    case NEW_PROJECT_STARTED:
    case SAVE_PROJECT_LAYOUT_STARTED:
      return {
        ...state,
        isSaving: true,
      };
    case SAVE_PROJECT_LAYOUT_SUCCEEDED:
      return {
        ...state,
        isSaving: false,
      };
    case NEW_PROJECT_SUCCEEDED:
      return {
        ...state,
        isSaving: false,
        byId: byId(state.byId, {
          type: ADD_PROJECT,
          payload: action.project,
        }),
      };
    default:
      return state;
  }
};


/*
 * SElECTORS
 */
export const selectProjects = state => state.projects;
export const selectProjectsList = createSelector(
  [selectProjects],
  projects => Object.keys(projects.byId).map(k => ({ ...projects.byId[k], id: k })),
);

export const selectProjectById = createCachedSelector(
  selectProjects,
  (state, id) => id,
  (projects, id) => ({ ...projects.byId[id], id }),
)(
  (state, id) => id,
);

export const selectProjectName = createCachedSelector(
  selectProjects,
  (state, id) => id,
  (projects, id) => projects.byId[id].name,
)(
  (state, id) => id,
);
export const selectProjectElasticsearch = createCachedSelector(
  selectProjects,
  (state, id) => id,
  (projects, id) => projects.byId[id].elasticsearch,
)(
  (state, id) => id,
);
export const selectProjectESIndex = createCachedSelector(
  selectProjects,
  (state, id) => id,
  (projects, id) => projects.byId[id].index_tweets,
)(
  (state, id) => id,
);

// export const selectProjectsDidInvalidate = createCachedSelector(
//   selectProjects,
//   (state, id) => id,
//   (projects, id) => projects.didInvalidate,
// )(
//   (state, id) => id,
// );

export const selectProjectVisualizations = createCachedSelector(
  selectProjects,
  (state, id) => id,
  (projects, id) => projects.byId[id].visualizations,
)(
  (state, id) => id,
);
export const selectProjectLayouts = createCachedSelector(
  selectProjects,
  (state, id) => id,
  (projects, id) => projects.byId[id].layouts,
)(
  (state, id) => id,
);
export const selectProjectLayoutName = createCachedSelector(
  selectProjects,
  (state, id) => id,
  (projects, id) => projects.byId[id].layoutName,
)(
  (state, id) => id,
);


export const selectProjectsIsSaving = createSelector(
  [selectProjects],
  projects => projects.isSaving,
);

export const selectProjectsIsFetching = createSelector(
  [selectProjects],
  projects => projects.isFetching,
);

export const selectProjectsDidInvalidate = createSelector(
  [selectProjects],
  projects => projects.didInvalidate,
);

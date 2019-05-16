import _ from 'lodash';

const initialState = {
  projects: [],
  isFetching: false,
  didInvalidate: false,
};

export const DOWNLOAD_PROJECTS = 'DOWNLOAD_PROJECTS';
export const INVALIDATE_PROJECTS = 'INVALIDATE_PROJECTS';
export const RECIEVE_PROJECTS = 'RECIEVE_PROJECTS';
export const FETCH_PROJECTS_STATS_SUCCESS = 'FETCH_PROJECTS_STATS_SUCCESS';
export const UPDATE_PROJECT = 'UPDATE_PROJECT';

export const dashboards = (state = initialState, action) => {
  console.log(action);
  switch (action.type) {
    case DOWNLOAD_PROJECTS:
      return _.assignIn({}, state, {
        projects: _.union(state.projects, action.projects),
      });
    case UPDATE_PROJECT:
      return _.assignIn({}, state, {
        projects: _.map(state.projects,
          a => (a.key === action.project.key ? _.assign({}, a, action.project) : a)),
      });
    case INVALIDATE_PROJECTS:
      return Object.assign({}, state, {
        didInvalidate: true,
        isFetching: true,
      });
    case RECIEVE_PROJECTS:
      return Object.assign({}, state, {
        isFetching: false,
        didInvalidate: false,
        projects: action.projects,
      });
    case FETCH_PROJECTS_STATS_SUCCESS:
      return _.assignIn({}, state, {
        projects: _.union(state.projects, action.projects),
      });
    default:
      return state;
  }
};

/* eslint-disable import/prefer-default-export */
import _ from 'lodash';

const initialState = {
//  projects: [],
  // isFetching: false,
  // didInvalidate: false,
  newProjectModal: false,
};

export const dashboards = (state = initialState, action) => {
  // console.log(action);
  switch (action.type) {
    // case 'FETCH_PROJECTS_SUCCEEDED':
    //   console.log('success');
    //   return _.assignIn({}, state, {
    //     isFetching: false,
    //     didInvalidate: false,
    //     projects: _.unionWith(state.projects, action.payload, _.isEqual),
    //   });
    // case 'UPDATE_PROJECT':
    //   return _.assignIn({}, state, {
    //     projects: _.map(state.projects,
    //       a => (a.key === action.project.key ? _.assign({}, a, action.project) : a)),
    //   });
    // case 'INVALIDATE_PROJECTS':
    //   return Object.assign({}, state, {
    //     didInvalidate: true,
    //     isFetching: true,
    //   });
    // case 'FETCH_PROJECTS_STATS_SUCCEEDED':
    //   return _.assignIn({}, state, {
    //     projects: _.unionWith(state.projects, action.payload, _.isEqual),
    //   });
    case 'OPEN_NEW_PROJECT_MODAL':
      return _.assignIn({}, state, {
        newProjectModal: true,
      });
    case 'CLOSE_NEW_PROJECT_MODAL':
      return _.assignIn({}, state, {
        newProjectModal: false,
      });
    default:
      return state;
  }
};

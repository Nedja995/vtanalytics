/* eslint-disable import/prefer-default-export */
import _ from 'lodash';

const initialState = {
  metas: [],
  opened: [],
  isFetching: false,
  didInvalidate: false,
};

export const projects = (state = initialState, action) => {
  console.log(action);
  switch (action.type) {
    case 'OPEN_PROJECT':
      let project = state.opened.find(i => i.meta.uuid === action.uuid);
      if (project === undefined) { project = state.metas.find(i => i.uuid === action.uuid); }
      console.log(project);
      return _.assignIn({}, state, {
        opened: [
          {
            meta: project,
            data: [],
            uuid: action.uuid,
          },
        ],
      });
    case 'FETCH_PROJECTS_SUCCEEDED':
      console.log('success');
      return _.assignIn({}, state, {
        isFetching: false,
        didInvalidate: false,
        metas: _.unionWith(state.metas, action.payload, _.isEqual),
      });
    case 'UPDATE_PROJECT':
      return _.assignIn({}, state, {
        metas: _.map(state.metas,
          a => (a.key === action.metas.key ? _.assign({}, a, action.project) : a)),
      });
    case 'INVALIDATE_PROJECTS':
      return Object.assign({}, state, {
        didInvalidate: true,
        isFetching: true,
      });
    case 'FETCH_PROJECTS_STATS_SUCCEEDED':
      return _.assignIn({}, state, {
        metas: _.unionWith(state.metas, action.payload, _.isEqual),
      });
    default:
      return state;
  }
};

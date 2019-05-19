/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';

import { fbFetchProjects } from '../libs/firebase';
import { esFetchProjectStats } from '../libs/elasticsearch';

// export const openProject = uuid => ({
//   type: 'OPEN_PROJECT',
//   uuid,
// });

export const updateProject = project => ({
  type: 'UPDATE_PROJECT',
  project,
});
export const invalidateProjects = () => ({
  type: 'INVALIDATE_PROJECTS',
});

export const fetchProjectsStats = createActionThunk('FETCH_PROJECTS_STATS',
  projects => esFetchProjectStats(projects));

export const fetchProjects = createActionThunk('FETCH_PROJECTS',
  () => fbFetchProjects());


export const openProject = uuid => async (dispatch) => {
  dispatch({
    type: 'OPEN_PROJECT',
    uuid,
  });
};

// export const openProject = createActionThunk('OPEN_PROJECT');
// export const openProject = createActionThunk('OPEN_PROJECT',
//   uuid => async () => ({
//     type: 'OPEN_PROJECT',
//     uuid,
//   });

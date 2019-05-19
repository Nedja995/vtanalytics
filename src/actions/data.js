/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';

import { fbFetchProjects, fbFetchCharts } from '../libs/firebase';
import { esFetchProjectStats } from '../libs/elasticsearch';
import {
  FETCH_PROJECTS,
  FETCH_PROJECTS_STATS,
  OPEN_PROJECT,
  FETCH_VISUALIZATIONS,
} from '../constants/action-types';

export const updateProject = project => ({
  type: 'UPDATE_PROJECT',
  project,
});
export const invalidateProjects = () => ({
  type: 'INVALIDATE_PROJECTS',
});

export const openProject = uuid => async (dispatch) => {
  dispatch({
    type: OPEN_PROJECT,
    uuid,
  });
};

export const fetchProjects = createActionThunk(
  FETCH_PROJECTS,
  () => fbFetchProjects(),
);

export const fetchProjectsStats = createActionThunk(
  FETCH_PROJECTS_STATS,
  projects => esFetchProjectStats(projects),
);

export const fetchVisualizations = createActionThunk(
  FETCH_VISUALIZATIONS,
  () => fbFetchCharts(),
);

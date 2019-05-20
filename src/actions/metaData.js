/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import {
  FETCH_PROJECTS,
  FETCH_PROJECTS_STATS,
  FETCH_VISUALIZATIONS,
} from '../constants/action-types';

import {
  fbFetchProjects,
  fbFetchCharts,
} from '../libs/firebase';
import {
  esFetchProjectStats,
} from '../libs/elasticsearch';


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

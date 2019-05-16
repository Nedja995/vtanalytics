/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';

import { fbFetchProjects } from '../../libs/firebase';
import { esFetchProjectStats } from '../../libs/elasticsearch';

export const openNewProjectModal = () => ({
  type: 'OPEN_NEW_PROJECT_MODAL',
});
export const closeNewProjectModal = () => ({
  type: 'CLOSE_NEW_PROJECT_MODAL',
});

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

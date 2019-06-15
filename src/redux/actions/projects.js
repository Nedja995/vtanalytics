/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import {
  FETCH_PROJECTS,
  FETCH_PROJECTS_STATS,
  INVALIDATE_PROJECTS,
  REMOVE_PROJECT,
} from '../reducers/projects';
import { fbFetchProjects } from '../../libs/firebase';
import { dbRemoveProject } from '../../libs/server-client';
import { esFetchProjectStats } from '../../libs/elasticsearch';

export const invalidateProjects = () => ({
  type: INVALIDATE_PROJECTS,
});

// export const fetchProjects = opFetchProjects;
export const fetchProjects = createActionThunk(
  FETCH_PROJECTS,
  () => fbFetchProjects(),
);

export const fetchProjectsStats = createActionThunk(
  FETCH_PROJECTS_STATS,
  projects => esFetchProjectStats(projects),
);

export const removeProject = createActionThunk(
  REMOVE_PROJECT,
  id => dbRemoveProject(id),
);

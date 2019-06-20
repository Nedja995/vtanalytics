/* eslint-disable import/prefer-default-export */
import { fetchVisualizations } from './visualizations';
import { setActiveWorkspace } from './ui-workspace';
import { fetchProjects, fetchProjectsStats } from './projects';
import { openWorkspace, loadDefaultProjectLayout } from './workspaces';
import { fetchLayouts } from './layouts';

export const loadProjectAndWorkspace = projectId => async (dispatch) => {
  console.log('loadProjectAndWorkspace');
  console.log(projectId);
  dispatch(fetchProjects())
    .then(projects => dispatch(fetchProjectsStats(projects)))
    .then(() => dispatch(fetchVisualizations()))
    .then(() => dispatch(fetchLayouts()))
    .then(() => dispatch(openWorkspace(projectId)))
    .then(() => dispatch(setActiveWorkspace(projectId)))
    .then(() => dispatch(loadDefaultProjectLayout()));
};

/* eslint-disable import/prefer-default-export */
import {
  DOWNLOAD_PROJECTS,
  UPDATE_PROJECT,
  INVALIDATE_PROJECTS,
  RECIEVE_PROJECTS,
  FETCH_PROJECTS_STATS_SUCCESS,
} from './reducer';

import { projectsRef } from '../../libs/firebase';
import { getProjectStats } from '../../libs/elasticsearch';

export const downloadProjects = projects => ({
  type: DOWNLOAD_PROJECTS,
  projects,
});
export const updateProject = project => ({
  type: UPDATE_PROJECT,
  project,
});
export const invalidateProjects = () => ({
  type: INVALIDATE_PROJECTS,
});
export const recieveProjects = projects => ({
  type: RECIEVE_PROJECTS,
  projects,
});
export const fetchProjectsStatsSuccess = projects => ({
  type: FETCH_PROJECTS_STATS_SUCCESS,
  projects,
});


export const fetchProjectsStats = projects => async (dispatch) => {
  console.log('fetchProjectsStats');
  console.log(projects);
  // eslint-disable-next-line no-restricted-syntax
  for (const key in projects) {
    // check if the property/key is defined in the object itself, not in parent
    if (key in projects) {
      // console.log(key, projects[key]);
      const esindex = projects[key].index;
      // await sleep(500);
      // console.log(`index: ${esindex}`);
      const stats = await getProjectStats(esindex);
      projects[key].doc_count = stats.docs;
      projects[key].users = stats.users;
      projects[key].min_date = stats.min_date;
      projects[key].max_date = stats.max_date;
    }
  }
  dispatch(fetchProjectsStatsSuccess(projects));
};

export const fetchProjects = () => (dispatch) => {
  dispatch(invalidateProjects());

  // The function called by the thunk middleware can return a value,
  // that is passed on as the return value of the dispatch method.

  // In this case, we return a promise to wait for.
  // This is not required by thunk middleware, but it is convenient for us.

  // return fetch('https://vtanalytics-2c894.firebaseio.com/Projects.json')
  //   .then(
  //     response => response.json(),
  //     // Do not use catch, because that will also catch
  //     // any errors in the dispatch and resulting render,
  //     // causing a loop of 'Unexpected batch number' errors.
  //     // https://github.com/facebook/react/issues/6895
  //     error => console.log('An error occurred.', error),
  //   )
  //   .then((json) => {
  //     // We can dispatch many times!
  //     // Here, we update the app state with the results of the API call.

  //     const dict = json;// JSON.parse(json);
  //     const keys = Object.keys(dict);
  //     const arr = keys.map(v => Object.assign({}, dict[v], { key: v }));
  //     console.log(arr);
  //     dispatch(recieveProjects(arr));
  //   });
  return projectsRef.once('value', (snapshot) => {
    const val = snapshot.val();
    const keys = Object.keys(val);
    const projects = keys.map(v => Object.assign({}, val[v], { key: v }));
    dispatch(recieveProjects(projects));
    dispatch(fetchProjectsStats(projects));
  });
};

/* eslint-disable import/prefer-default-export */
import { createActionThunk } from 'redux-thunk-actions';
import {
  FETCH_PROJECTS,
  FETCH_PROJECTS_STATS,
  FETCH_VISUALIZATIONS,
  SAVE_PROJECT_META_STARTED,
  SAVE_PROJECT_META_SUCCEEDED,
  SAVE_VISUALIZATION_STARTED,
  SAVE_VISUALIZATION_SUCCEEDED,
} from '../constants/action-types';

import {
  fbFetchProjects,
  fbFetchCharts,
  fbUpdateProject,
  fbsaveVisualization,
} from '../libs/firebase';
import {
  esFetchProjectStats,
} from '../libs/elasticsearch';

const loadLocaVisualizations = async () => {
  const BarChartUsers = await import('../components/TwitterVizualization/BarChartUsers');
  const DatetimeChart = await import('../components/TwitterVizualization/DatetimeChart');
  const LineChartActivity = await import('../components/TwitterVizualization/LineChartActivity');
  const PieChartMedias = await import('../components/TwitterVizualization/PieChartMedias');
  const HashtagsWordCloud = await import('../components/TwitterVizualization/HashtagsWordCloud');
  const TweetsWordCloud = await import('../components/TwitterVizualization/TweetsWordCloud');
  const specs = [
    BarChartUsers.default,
    DatetimeChart.default,
    LineChartActivity.default,
    PieChartMedias.default,
    TweetsWordCloud.default,
    HashtagsWordCloud.default,
  ];
  return specs;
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
  // () => fbFetchCharts(),
  () => loadLocaVisualizations(),
);

// export const saveOpenedProjectMeta = createActionThunk(
//   SAVE_PROJECT_META,
//   project => fbUpdateProject(project),
// );


export const saveOpenedProjectMeta = () => async (dispatch, getState) => {
  dispatch({
    type: SAVE_PROJECT_META_STARTED,
  });
  const { uuid, opened } = getState().workspace;
  const openedProject = opened.find(i => i.uuid === uuid);
  console.log(openedProject);
  const res = await fbUpdateProject(openedProject.meta);
  dispatch({
    type: SAVE_PROJECT_META_SUCCEEDED,
    project: openedProject.meta,
  });
};

export const saveVisualization = visualizationSpec => async (dispatch) => {
  dispatch({
    type: SAVE_VISUALIZATION_STARTED,
  });
  const res = await fbsaveVisualization(visualizationSpec);
  dispatch({
    type: SAVE_VISUALIZATION_SUCCEEDED,
    visualization: visualizationSpec,
  });
};

import { ADD_NOTIFICATION } from '../reducers/ui-notifications';
import { addNotification } from '../actions/ui-notifications';
// import { FETCH_VISUALIZATION_DATA_FAILED } from '../reducers/ui-visualizations';

import {
  SAVE_PROJECT_LAYOUT_SUCCEEDED,
  FETCH_PROJECTS_FAILED,
  SAVE_PROJECT_LAYOUT_FAILED,
  FETCH_PROJECTS_STATS_FAILED,
} from '../reducers/projects';

const INFO = 'INFO';
const SUCCESS = 'SUCCESS';
const ERROR = 'ERROR';
const WARNING = 'WARNING';

export default store => next => (action) => {
  switch (action.type) {
    case SAVE_PROJECT_LAYOUT_SUCCEEDED:
      store.dispatch(addNotification(SUCCESS, 'Project layout saved'));
      break;
    // case FETCH_VISUALIZATION_DATA_FAILED:
    //   store.dispatch(addNotification(ERROR, action.error));
    //   break;
    case FETCH_PROJECTS_FAILED:
      store.dispatch(addNotification(ERROR, `Database failed.\n
                                             Message: ${action.payload.code}`));
      break;
    case SAVE_PROJECT_LAYOUT_FAILED:
    // case FETCH_PROJECTS_STATS_FAILED:
      store.dispatch(addNotification(ERROR, action.error));
      break;
    default:
      break;
  }
  return next(action);
};

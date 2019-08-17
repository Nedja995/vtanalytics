import { ADD_NOTIFICATION } from '../reducers/ui-notifications';
import { addNotification } from '../actions/ui-notifications';
// import { FETCH_VISUALIZATION_DATA_FAILED } from '../reducers/ui-visualizations';

import {
  SAVE_PROJECT_LAYOUT_SUCCEEDED,
  FETCH_PROJECTS_FAILED,
  SAVE_PROJECT_LAYOUT_FAILED,
  FETCH_PROJECTS_STATS_FAILED,
  NEW_PROJECT_FAILED,
  NEW_PROJECT_SUCCEEDED,
} from '../reducers/projects';
import { SAVE_NEW_LAYOUT_FAILED } from '../reducers/layouts';
import { USER_LOGIN_SUCCEEDED, USER_LOGOUT_SUCCEEDED } from '../reducers/user';
import { SET_WORKSPACE_FAILED } from '../reducers/workspaces';

const INFO = 'INFO';
const SUCCESS = 'SUCCESS';
const ERROR = 'ERROR';
const WARNING = 'WARNING';

export default store => next => (action) => {
  switch (action.type) {
    case USER_LOGOUT_SUCCEEDED:
      store.dispatch(addNotification(SUCCESS, 'Logout successfully.'));
      break;
    case USER_LOGIN_SUCCEEDED:
      store.dispatch(addNotification(SUCCESS, 'Login successfully.'));
      break;
    case SAVE_PROJECT_LAYOUT_SUCCEEDED:
      store.dispatch(addNotification(SUCCESS, 'Project layout saved'));
      break;
    case NEW_PROJECT_SUCCEEDED:
      store.dispatch(addNotification(SUCCESS, 'Project created successfully'));
      break;
    case FETCH_PROJECTS_FAILED:
      store.dispatch(addNotification(ERROR, `Database failed.\n
                                             Message: ${action.payload.code}`));
      break;
    case SAVE_NEW_LAYOUT_FAILED:
    case SET_WORKSPACE_FAILED:
    case NEW_PROJECT_FAILED:
    case SAVE_PROJECT_LAYOUT_FAILED:
    case FETCH_PROJECTS_STATS_FAILED:
      store.dispatch(addNotification(ERROR, action.error));
      break;
    default:
      break;
  }
  return next(action);
};

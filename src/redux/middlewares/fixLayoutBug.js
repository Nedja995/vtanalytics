import {
  CHANGE_LAYOUTS,
  SET_PROJECT_DEFAULT_LAYOUT,
} from '../reducers/workspaces';
import {
  disableEditMode,
  enableEditMode,
} from '../actions/ui-workspace';

export default store => next => (action) => {
  switch (action.type) {
    case SET_PROJECT_DEFAULT_LAYOUT:
      setTimeout(() => store.dispatch(enableEditMode()), 1000);
      setTimeout(() => store.dispatch(disableEditMode()), 2000);
      break;
    default:
      break;
  }
  return next(action);
  // const timeoutId = setTimeout(() => next(action), action.meta.delay);
  // return function cancel() {
  //   clearTimeout(timeoutId);
  // };
};

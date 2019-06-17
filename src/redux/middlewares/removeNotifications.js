import { ADD_NOTIFICATION } from '../reducers/ui-notifications';
import { removeNotification } from '../actions/ui-notifications';

const INFO = 'INFO';
const SUCCESS = 'SUCCESS';
const ERROR = 'ERROR';
const WARNING = 'WARNING';

export default store => next => (action) => {
  switch (action.type) {
    case ADD_NOTIFICATION:
      switch (action.message.type) {
        case INFO:
        case SUCCESS:
          setTimeout(() => store.dispatch(removeNotification(action.id)), 3000);
          break;
        default:
          break;
      }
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

import logger from './middlewares/logger';
import addNotification from './middlewares/addNotification';
import removeNotifications from './middlewares/removeNotifications';

export default (applyFunc) => {
  // applyFunc(logger);
  applyFunc(addNotification);
  applyFunc(removeNotifications);
};

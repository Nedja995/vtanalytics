import logger from './middlewares/logger';
import addNotification from './middlewares/addNotification';
import removeNotifications from './middlewares/removeNotifications';
import fixLayoutBug from './middlewares/fixLayoutBug';

export default (applyFunc) => {
  // applyFunc(logger);
  applyFunc(addNotification);
  applyFunc(removeNotifications);
  applyFunc(fixLayoutBug);
};

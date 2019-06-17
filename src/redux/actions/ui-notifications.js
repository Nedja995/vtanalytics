/* eslint-disable import/prefer-default-export */
import uuidv4 from 'uuid/v4';
import {
  ADD_NOTIFICATION,
  REMOVE_NOTIFICATION,
} from '../reducers/ui-notifications';

export const addNotification = (type, text) => ({
  type: ADD_NOTIFICATION,
  id: uuidv4(),
  message: { type, text },
});


export const removeNotification = id => ({
  type: REMOVE_NOTIFICATION,
  id,
});

/* eslint-disable import/prefer-default-export */
import { createSelector } from 'reselect';
import createCachedSelector from 're-reselect';
import uuidv4 from 'uuid/v4';
import _ from 'lodash';

export const ADD_NOTIFICATION = 'ADD_NOTIFICATION';
export const REMOVE_NOTIFICATION = 'REMOVE_NOTIFICATION';

const initialById = {};

const initialState = {
  byId: initialById,
};

const initialNotification = {
  id: '',
  type: 'UNKNOWN',
  text: '',
};

const notification = (state = initialNotification, action) => {
  switch (action.type) {
    case ADD_NOTIFICATION:
      return {
        id: action.id,
        type: action.message.type,
        text: action.message.text,
      };
    default:
      return state;
  }
};

const byId = (state = initialById, action) => {
  switch (action.type) {
    case REMOVE_NOTIFICATION:
      return _.omit(state, [action.id]);
    case ADD_NOTIFICATION:
      return {
        ...state,
        [action.id]: notification(state[action.id], action),
      };
    default:
      return state;
  }
};


export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case REMOVE_NOTIFICATION:
    case ADD_NOTIFICATION:
      return {
        ...state,
        byId: byId(state.byId, action),
      };
    default:
      return state;
  }
};

/*
 * SELECTORS
 */
export const selectUiNotifications = state => state.uiNotifications;

export const selectUiNotificationById = createCachedSelector(
  selectUiNotifications,
  (state, id) => id,
  (uiNotifications, id) => ({ ...uiNotifications.byId[id] }),
)(
  (state, id) => id,
);

export const selectUiNotificationsList = createSelector(
  [selectUiNotifications],
  uiNotifications => Object.keys(uiNotifications.byId).map(id => ({
    ...uiNotifications.byId[id],
    id,
  })),
);

export const selectUiNotificationType = createCachedSelector(
  selectUiNotifications,
  (state, id) => id,
  (uiNotifications, id) => uiNotifications.byId[id].type,
)(
  (state, id) => id,
);

export const selectUiNotificationText = createCachedSelector(
  selectUiNotifications,
  (state, id) => id,
  (uiNotifications, id) => uiNotifications.byId[id].text,
)(
  (state, id) => id,
);

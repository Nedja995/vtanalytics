import {
  serverNewTwintProject,
  serverRemoveProject,
} from '../../libs/server-client';
import {
  selectUserJWT,
} from '../reducers/user';

export const SERVER_START_TWITTER_PROJECT = 'SERVER_START_TWITTER_PROJECT';
export const SERVER_START_TWITTER_PROJECT_STARTED = 'SERVER_START_TWITTER_PROJECT_STARTED';
export const SERVER_START_TWITTER_PROJECT_SUCCEEDED = 'SERVER_START_TWITTER_PROJECT_SUCCEEDED';
export const SERVER_START_TWITTER_PROJECT_FAILED = 'SERVER_START_TWITTER_PROJECT_FAILED';
export const SERVER_REMOVE_PROJECT = 'SERVER_REMOVE_PROJECT';
export const SERVER_REMOVE_PROJECT_SUCCEEDED = 'SERVER_REMOVE_PROJECT_SUCCEEDED';
export const SERVER_REMOVE_PROJECT_FAILED = 'SERVER_REMOVE_PROJECT_FAILED';

export const serverCreateTwitterProject = (
  name,
  query,
  isUser,
  since,
  until,
  elasticsearch,
  esIndex,
) => async (dispatch, getState) => {
  const jwt = selectUserJWT(getState());
  dispatch({
    type: SERVER_START_TWITTER_PROJECT,
    payload: {
      name,
      query,
      isUser,
      since,
      until,
      elasticsearch,
      esIndex,
    },
  });
  await serverNewTwintProject(
    name,
    query,
    isUser,
    since,
    until,
    elasticsearch,
    esIndex,
    jwt,
  );
  dispatch({
    type: SERVER_START_TWITTER_PROJECT_SUCCEEDED,
    name,
  });
};

export const removeProject = id => async (dispatch, getState) => {
  const jwt = selectUserJWT(getState());
  dispatch({
    type: SERVER_REMOVE_PROJECT,
    id,
  });
  await serverRemoveProject(
    id,
    jwt,
  );
  dispatch({
    type: SERVER_START_TWITTER_PROJECT_SUCCEEDED,
    id,
  });
};

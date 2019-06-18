/* eslint-disable import/prefer-default-export */
// import { createActionThunk } from 'redux-thunk-actions';

import {
  USER_LOGIN_STARTED,
  USER_LOGIN_SUCCEEDED,
  USER_LOGIN_FAILED,
  USER_LOGOUT_STARTED,
  USER_LOGOUT_SUCCEEDED,
  USER_LOGOUT_FAILED,
} from '../reducers/user';

import {
  fbLogin,
  fbLogout,
} from '../../libs/firebase';

export const userLogin = (email, password) => async (dispatch) => {
  dispatch({
    type: USER_LOGIN_STARTED,
  });

  const res = await fbLogin(
    email,
    password,
  );
  if (res.success) {
    dispatch({
      type: USER_LOGIN_SUCCEEDED,
      user: res.user,
    });
  } else {
    dispatch({
      type: USER_LOGIN_FAILED,
      error: res.error,
      errorEmail: res.errorEmail,
      errorPassword: res.errorPassword,
    });
  }
};

export const logout = () => async (dispatch) => {
  dispatch({
    type: USER_LOGOUT_STARTED,
  });

  const res = await fbLogout();
  if (res.success) {
    dispatch({
      type: USER_LOGOUT_SUCCEEDED,
    });
  } else {
    dispatch({
      type: USER_LOGOUT_FAILED,
      error: res.error,
    });
  }
};

/* eslint-disable import/prefer-default-export */
import { createSelector } from 'reselect';

// import selectWorkspaces from './workspaces';

export const USER_LOGIN_STARTED = 'USER_LOGIN_STARTED';
export const USER_LOGIN_SUCCEEDED = 'USER_LOGIN_SUCCEEDED';
export const USER_LOGIN_FAILED = 'USER_LOGIN_FAILED';

export const USER_LOGOUT_STARTED = 'USER_LOGOUT_STARTED';
export const USER_LOGOUT_SUCCEEDED = 'USER_LOGOUT_SUCCEEDED';
export const USER_LOGOUT_FAILED = 'USER_LOGOUT_FAILED';

// const emptyArray = [];
// const emptyObject = {};

const initialState = {
  isLogin: false,
  isAuthenticated: false,
  displayName: '',
  email: '',
  isVerified: false,
  refreshToken: '',
  jwt: '',
  error: '',
  errorEmail: '',
  errorPassword: '',
};

export const reducer = (state = initialState, action) => {
  switch (action.type) {
    case USER_LOGIN_STARTED:
      return {
        ...state,
        isLogin: true,
      };
    case USER_LOGIN_SUCCEEDED:
      return {
        ...state,
        isLogin: false,
        isAuthenticated: true,
        displayName: action.user.displayName || action.user.email,
        email: action.user.email,
        isVerified: action.user.isVerified,
        refreshToken: action.user.refreshToken,
        jwt: action.user.jwt,
        error: '',
        errorEmail: '',
        errorPassword: '',
      };
    case USER_LOGIN_FAILED:
      return {
        ...state,
        isLogin: false,
        isAuthenticated: false,
        displayName: '',
        email: '',
        refreshToken: '',
        isVerified: false,
        error: action.error,
        errorEmail: action.errorEmail,
        errorPassword: action.errorPassword,
      };
    case USER_LOGOUT_SUCCEEDED:
      return {
        ...state,
        isLogin: false,
        isAuthenticated: false,
        displayName: '',
        email: '',
        refreshToken: '',
        isVerified: false,
      };
    default:
      return state;
  }
};

/*
 * SELECTORS
 */
export const selectUser = state => state.user;

export const selectUserIsLogin = createSelector(
  [selectUser],
  user => user.isLogin,
);
export const selectUserIsAuthenticated = createSelector(
  [selectUser],
  user => user.isAuthenticated,
);
export const selectUserIsVerified = createSelector(
  [selectUser],
  user => user.isVerified,
);
export const selectUserRefreshToken = createSelector(
  [selectUser],
  user => user.refreshToken,
);
export const selectUserEmail = createSelector(
  [selectUser],
  user => user.email,
);
export const selectUserDisplayName = createSelector(
  [selectUser],
  user => user.displayName,
);
export const selectUserError = createSelector(
  [selectUser],
  user => user.error,
);

export const selectUserErrorEmail = createSelector(
  [selectUser],
  user => user.errorEmail,
);

export const selectUserErrorPassword = createSelector(
  [selectUser],
  user => user.errorPassword,
);
export const selectUserJWT = createSelector(
  [selectUser],
  user => user.jwt,
);

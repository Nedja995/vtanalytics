import React from 'react';
import PropTypes from 'prop-types';
import { Redirect } from 'react-router-dom';
import { connect } from 'react-redux';

import GuestLayout from '../../guest-layout';
import cookie from '../../../libs/cookie';
import Authenticator from '../../fake-authenticator';
// import { withFirebase } from '../../Firebase';
import { userLogin } from '../../../redux/actions/user';
import {
  selectUserError,
  selectUserIsLogin,
  selectUserErrorEmail,
  selectUserErrorPassword,
} from '../../../redux/reducers/user';

export default @connect(state => ({
  error: selectUserError(state),
  errorEmail: selectUserErrorEmail(state),
  errorPassword: selectUserErrorPassword(state),
  isLogin: selectUserIsLogin(state),
}))
class Login extends React.Component {
  onLoginRedirectUrl = '/dashboard';

  static propTypes = {
    error: PropTypes.string,
    errorEmail: PropTypes.string,
    errorPassword: PropTypes.string,
    isLogin: PropTypes.bool,
  };

  static defaultProps = {
    isLogin: false,
    error: '',
    errorEmail: '',
    errorPassword: '',
  };

  // componentDidMount() {
  //   const isLoggedIn = Authenticator.isLoggedIn();
  //   if (isLoggedIn) {
  //     this.setState({
  //       loaded: true,
  //       loggedIn: true,
  //     });
  //   } else {
  //     this.setState({
  //       loaded: true,
  //     });
  //   }
  // }

  //   handleSubmit(e) {
  //     if (e && e.preventDefault) e.preventDefault();
  //     const loginData = new FormData(e.target);
  //     const email = loginData.get('email');
  //     const password = loginData.get('password');
  //     if (email !== 'demo' || password !== 'demo') {
  //       this.setState({
  //         error: email !== 'demo' ? 'email' : 'password',
  //         errorMsg: 'Please use email:password as demo:demo',
  //       });
  //     } else {
  //       cookie.setItem('secretKey', 'allowmein');
  //       this.setState({
  //         loggedIn: true,
  //       });
  //     }
  //   }

  onLogin = (event) => {
    const { dispatch } = this.props;
    if (event && event.preventDefault) event.preventDefault();
    console.log('login');
    // const { firebase } = this.props;
    const loginData = new FormData(event.target);
    const email = loginData.get('email');
    const password = loginData.get('password');
    dispatch(userLogin(email, password));

    // firebase
    //   .doSignInWithEmailAndPassword(email, password)
    //   .then(() => {
    //     console.log('loggedIn');
    //     this.state({ loggedIn: true });
    //     // this.setState({ ...INITIAL_STATE });
    //     // this.props.history.push(ROUTES.HOME);
    //   })
    //   .catch((error) => {
    //     this.setState({ error });
    //   });

    event.preventDefault();
  };

  render() {
    const {
      error,
      errorEmail,
      errorPassword,
      history,
    } = this.props;
    // if (!loaded) return null;
    // if (loggedIn) {
    //   return <Redirect push={false} to={this.onLoginRedirectUrl} />;
    // }
    return (
      <GuestLayout history={history}>
        <div className="columns is-centered p-t-xl p-r-md p-l-md">
          <div className="column is-half">
            <div className="box">
              <h1 className="title">Login</h1>
              <form onSubmit={this.onLogin}>
                <div className="field">
                  <label className="label" htmlFor="email">
                    email
                    <div className="control">
                      <input
                        defaultValue=""
                        id="email"
                        name="email"
                        className={`input ${errorEmail === 'email' ? 'is-danger' : ''}`}
                        type="email"
                        placeholder="Username input"
                      />
                    </div>
                    {errorEmail && (<p className="help is-danger">{errorEmail}</p>)}
                  </label>
                </div>
                <div className="field">
                  <label className="label" htmlFor="password">
                    Password
                    <div className="control">
                      <input
                        defaultValue=""
                        id="password"
                        name="password"
                        className={`input ${errorPassword === 'password' ? 'is-danger' : ''}`}
                        type="password"
                        placeholder="********"
                      />
                    </div>
                    {errorPassword && (<p className="help is-danger">{errorPassword}</p>)}
                  </label>
                </div>
                <div className="field is-grouped">
                  <div className="control">
                    <button type="submit" className="button is-link">Login</button>
                  </div>
                  {/* <div className="control">
                    <button type="button" className="button is-link" onClick={() => { console.log('register'); }}>Register</button>
                  </div> */}
                </div>
                {
                  error !== '' && (
                    <p className="help is-danger">
                      {error}
                    </p>
                  )
                }
              </form>

            </div>
          </div>
        </div>
      </GuestLayout>
    );
  }
}

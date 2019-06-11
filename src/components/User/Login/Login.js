import React from 'react';
import PropTypes from 'prop-types';
import { Redirect } from 'react-router-dom';
import GuestLayout from '../../guest-layout';
import cookie from '../../../libs/cookie';
import Authenticator from '../../fake-authenticator';
import { withFirebase } from '../../Firebase';

class Login extends React.Component {
  onLoginRedirectUrl = '/dashboard';

  constructor(props) {
    super(props);
    this.state = {
      loaded: false,
      loggedIn: false,
      error: '',
      errorMsg: '',
    };
  }

  componentDidMount() {
    const isLoggedIn = Authenticator.isLoggedIn();
    if (isLoggedIn) {
      this.setState({
        loaded: true,
        loggedIn: true,
      });
    } else {
      this.setState({
        loaded: true,
      });
    }
  }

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
    if (event && event.preventDefault) event.preventDefault();
    console.log('login');
    const { firebase } = this.props;
    const loginData = new FormData(event.target);
    const email = loginData.get('email');
    const password = loginData.get('password');

    firebase
      .doSignInWithEmailAndPassword(email, password)
      .then(() => {
        console.log('loggedIn');
        this.state({ loggedIn: true });
        // this.setState({ ...INITIAL_STATE });
        // this.props.history.push(ROUTES.HOME);
      })
      .catch((error) => {
        this.setState({ error });
      });

    event.preventDefault();
  };

  render() {
    const {
      loggedIn,
      error,
      errorMsg,
      loaded,
    } = this.state;
    const {
      history,
    } = this.props;
    if (!loaded) return null;
    if (loggedIn) {
      return <Redirect push={false} to={this.onLoginRedirectUrl} />;
    }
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
                        defaultValue="demo"
                        id="email"
                        name="email"
                        className={`input ${error === 'email' ? 'is-danger' : ''}`}
                        type="email"
                        placeholder="Username input"
                      />
                    </div>
                  </label>
                </div>
                <div className="field">
                  <label className="label" htmlFor="password">
                    Password
                    <div className="control">
                      <input
                        defaultValue="demo"
                        id="password"
                        name="password"
                        className={`input ${error === 'password' ? 'is-danger' : ''}`}
                        type="password"
                        placeholder="********"
                      />
                    </div>
                  </label>
                </div>
                <div className="field is-grouped">
                  <div className="control">
                    <button type="submit" className="button is-link">Login</button>
                  </div>
                  <div className="control">
                    <button type="button" className="button is-link" onClick={() => { console.log('register'); }}>Register</button>
                  </div>
                </div>
                {
                  error !== '' && (
                    <p className="help is-danger">
                      {errorMsg}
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
Login.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  firebase: PropTypes.object.isRequired,
};
export default withFirebase(Login);

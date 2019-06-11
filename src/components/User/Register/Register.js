import React from 'react';
import { Redirect } from 'react-router-dom';
import GuestLayout from '../../guest-layout';
import cookie from '../../../libs/cookie';
import Authenticator from '../../fake-authenticator';

export default class Register extends React.Component {
  onLoginRedirectUrl = '/login';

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

  handleSubmit(e) {
    if (e && e.preventDefault) e.preventDefault();
    const loginData = new FormData(e.target);
    const email = loginData.get('email');
    const password = loginData.get('password');
    if (email !== 'demo' || password !== 'demo') {
      this.setState({
        error: email !== 'demo' ? 'email' : 'password',
        errorMsg: 'Please use email:password as demo:demo',
      });
    } else {
      cookie.setItem('secretKey', 'allowmein');
      this.setState({
        loggedIn: true,
      });
    }
  }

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
              <h1 className="title">Register</h1>
              <form onSubmit={e => this.handleSubmit(e)}>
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
                    <button type="submit" className="button is-link">Register</button>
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

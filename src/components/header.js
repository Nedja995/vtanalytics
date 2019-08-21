import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { logout } from '../redux/actions/user';
import {
  selectUserDisplayName,
  selectUserIsAuthenticated,
} from '../redux/reducers/user';
// import { addNotification } from '../redux/actions/ui-notifications';

const emptyFunction = () => { };

export default @connect(state => ({
  userName: selectUserDisplayName(state) || 'User',
  isAuthenticated: selectUserIsAuthenticated(state),
}))
class Header extends PureComponent {
  static propTypes = {
    // eslint-disable-next-line react/forbid-prop-types
    history: PropTypes.object,
    dispatch: PropTypes.func,
    userName: PropTypes.string,
    isAuthenticated: PropTypes.bool,
  };

  static defaultProps = {
    dispatch: () => { },
    history: { push: (pathname) => { } },
    userName: 'User',
    isAuthenticated: false,
  }

  constructor(props) {
    super(props);
    this.state = {
      open: false,
    };
  }

  goto = (url) => {
    const { history } = this.props;
    this.closeMenuBar();
    history.push({ pathname: url });
  }

  toggleMenuBar = (e) => {
    const { open } = this.state;
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    this.setState({
      open: !open,
    });
  }

  closeMenuBar = () => {
    this.setState({ open: false });
  }

  dispatchLogout = () => {
    const { dispatch } = this.props;
    dispatch(logout());
  }

  render() {
    const { open } = this.state;
    const {
      userName,
      isAuthenticated,
    } = this.props;
    return (
      <div>
        <nav className="navbar" role="navigation" aria-label="main navigation">
          <div className="navbar-brand">
            {/* <Link to="/" className=" navbar-item"><strong>VEDashboard</strong></Link> */}
            <button
              type="button"
              onClick={this.toggleMenuBar}
              className={`navbar-burger ${open ? 'is-active' : ''}`}
              aria-label="menu"
              aria-expanded="false"
              style={{
                background: 'none',
                border: 'none',
                outline: 'none',
              }}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
          <div className={`navbar-menu ${open ? 'is-active' : ''}`}>
            <a className="navbar-item is-link" onClick={() => this.goto('/')}>
              Home
            </a>
            <a className="navbar-item is-link" onClick={() => this.goto('/projects')}>
              Projects
            </a>

            {/* USER  */}
            <div
              className="navbar-end has-margin-right-30"
              style={{
                zIndex: 1111,
              }}
            >
              <div className="navbar-item has-dropdown is-hoverable has-margin-5">
                <a className="navbar-link">
                  {userName}
                </a>
                <div className="navbar-dropdown has-width-200">
                  {isAuthenticated ? (
                    <a
                      className="navbar-item is-link"
                      onClick={this.dispatchLogout}
                      onKeyDown={emptyFunction}
                    >
                      Logout
                    </a>
                  ) : (
                    <a
                        className="navbar-item is-link"
                        onClick={() => this.goto('/login')}
                        onKeyDown={() => { }}
                      >
                        Login
                      </a>

                  )}
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>
    );
  }
}

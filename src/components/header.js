import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
// import { Link } from 'react-router-dom';

export default class Header extends PureComponent {
  static propTypes = {
    history: PropTypes.object.isRequired
  };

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

  render() {
    const { open } = this.state;
    return (
      <div>
        <nav className="navbar" role="navigation" aria-label="main navigation">
          <div className="container">
            <div className="navbar-brand">
              {/* <Link to="/" className=" navbar-item"><strong>VTAnalytics</strong></Link> */}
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
              <a className="navbar-item is-link" onClick={() => this.goto("/")}>
                Home
              </a>
              <a className="navbar-item is-link" onClick={() => this.goto("/dashboards")}>
                Dashboards
              </a>
              <a className="navbar-item is-link" onClick={() => this.goto("/login")}>
                Login
              </a>
            </div>
          </div>
        </nav>
      </div>
    );
  }
}


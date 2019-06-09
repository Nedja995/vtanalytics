import React, { PureComponent } from 'react';
// import { Link } from 'react-router-dom';

export default class Header extends PureComponent {
  constructor(props) {
    super(props);
    this.state = {
      open: false,
    };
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
            <a
                href="/"
                className="navbar-item"
              >
                Home
              </a>
              <a
                href="/dashboards"
                className="navbar-item"
              >
                Dashboards
              </a>
              <a
                href="/login"
                target="_blank"
                rel="noreferrer noopener nofollow"
                className="navbar-item"
              >
                Login
              </a>
              {/* <Link className="navbar-item" to="/" onClick={this.closeMenuBar}>
                Home
              </Link>
              <Link className="navbar-item" to="/dashboards" onClick={this.closeMenuBar}>
                Dashboards
              </Link>
              <Link className="navbar-item" to="/login" onClick={this.closeMenuBar}>
                Login
              </Link> */}
            </div>
          </div>
        </nav>
      </div>
    );
  }
}

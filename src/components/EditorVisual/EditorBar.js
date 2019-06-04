import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import styles from './styles.css';


class EditorBar extends PureComponent {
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
    const {
      onSave,
    } = this.props;
    return (
      <div>
        <nav className="navbar" role="navigation" aria-label="main navigation">
          <div className={`container is-fluid is-marginless ${styles.barRow}`}>
            <div className="navbar-brand">
              <button
                type="button"
                onClick={e => this.toggleMenuBar(e)}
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
              {onSave && (
              <button
                type="button"
                className={`${open ? 'navbar-item' : ''} has-width-150`}
                onClick={onSave}
              >
                Save
              </button>
              )}
            </div>
          </div>
        </nav>
      </div>
    );
  }
}

EditorBar.defaultProps = {
  onSave: undefined,
};
EditorBar.propTypes = {
  onSave: PropTypes.func,
};
export default EditorBar;

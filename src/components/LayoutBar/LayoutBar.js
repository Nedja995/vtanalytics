import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import styles from './styles.css';
import Button from './Button';
// import { Link } from 'react-router-dom';
import {
  OPEN_ADD_VISUALIZATION_MODAL,
} from '../../constants/action-types';

export default @connect()
class LayoutBar extends PureComponent {
  static propTypes = {
    dispatch: PropTypes.func,
  };

  static defaultProps = {
    dispatch: () => {},
  }

  constructor(props) {
    super(props);
    this.state = {
      open: false,
    };
  }

  toggleMenuBar(e) {
    const { open } = this.state;
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    this.setState({
      open: !open,
    });
  }

  closeMenuBar() {
    this.setState({ open: false });
  }

  render() {
    const { open } = this.state;
    const {
      onSaveToServer,
      onLoadDefault,
      onSaveToLocal,
      onLoadLocal,
      onLoadServer,
      onOpenAddVisual,
      dispatch,
    } = this.props;
    return (
      <div>
        <nav className="navbar" role="navigation" aria-label="main navigation">
          <div className={`container is-fluid is-marginless ${styles.row}`}>
            <div className="navbar-brand">
              <b className="navbar-item">Layout</b>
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
              <Button
                label="Add new chart"
                onPress={() => dispatch({ type: OPEN_ADD_VISUALIZATION_MODAL })}
              />
              <Button
                label="Save to server"
                onPress={onSaveToServer}
              />
              {(onLoadDefault !== undefined) ? (
                <Button
                  label="Load default"
                  onPress={onLoadDefault}
                />
              ) : undefined }
              {(onLoadServer !== undefined) ? (
                <Button
                  label="Load server"
                  onPress={onLoadServer}
                />
              ) : undefined }
              {(onLoadLocal !== undefined) ? (
                <Button
                  label="Load local"
                  onPress={onLoadLocal}
                />
              ) : undefined }
              {(onSaveToLocal !== undefined) ? (
                <Button
                  label="Save to local"
                  onPress={onSaveToLocal}
                />
              ) : undefined }

            </div>
          </div>
        </nav>
      </div>
    );
  }
}

// LayoutBar.defaultProps = {
//   onSaveToServer: () => {},
//   onSaveToLocal: undefined,
//   onLoadDefault: undefined,
//   onLoadLocal: undefined,
//   onLoadServer: undefined,
//   // onOpenAddVisual: undefined,
// };
// LayoutBar.propTypes = {
//   onSaveToServer: PropTypes.func,
//   onSaveToLocal: PropTypes.func,
//   onLoadDefault: PropTypes.func,
//   onLoadServer: PropTypes.func,
//   onLoadLocal: PropTypes.func,
//   // onOpenAddVisual: PropTypes.func,
// };
// export default LayoutBar;

import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import styles from './styles.css';
import Button from './Button';
// import { Link } from 'react-router-dom';
import {
  openAddVisualizationModal,
  invalidateVisualizationsData,
} from '../../../actions/workspace';
import {
  saveOpenedProjectMeta,
} from '../../../actions/metaData';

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
                onPress={() => dispatch(openAddVisualizationModal())}
              />
              <Button
                label="Refresh data"
                onPress={() => dispatch(invalidateVisualizationsData())}
              />
              <Button
                label="Save project"
                onPress={() => dispatch(saveOpenedProjectMeta())}
              />
            </div>
          </div>
        </nav>
      </div>
    );
  }
}

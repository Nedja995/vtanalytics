import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import styles from './styles.css';
import Button from './Button';
// import { Link } from 'react-router-dom';
// import {
//   openSaveLayoutModal,
//   invalidateVisualizationsData,
// } from '../../../actions/workspace';
// import {
//   saveOpenedProjectMeta,
// } from '../../../actions/metaData';
import {
  enableEditMode,
  enableEditIsDraggable,
  enableEditIsResizable,
  disableEditMode,
  disableEditIsDraggable,
  disableEditIsResizable,
  openAddVisualizationModal,
  openChangeLayoutModal,
  openSaveLayoutModal,
} from '../../../redux/actions/ui-workspace';
import {
  selectIsEditMode,
  selectIsDraggable,
  selectIsResizable,
} from '../../../redux/reducers/ui-workspace';
import {
  invalidateVisualizationsDataByWorkspaceId,
} from '../../../redux/actions/ui-visualizations';
import { saveOpenedProjectLayout } from '../../../redux/actions/projects';

export default @connect(state => ({
  editMode: selectIsEditMode(state),
  editIsDraggable: selectIsDraggable(state),
  editIsResizable: selectIsResizable(state),
}))
class LayoutBar extends PureComponent {
  static propTypes = {
    dispatch: PropTypes.func,
    workspaceId: PropTypes.string,
    editMode: PropTypes.bool,
    editIsDraggable: PropTypes.bool,
    editIsResizable: PropTypes.bool,
  };

  static defaultProps = {
    dispatch: () => { },
    workspaceId: '',
    editMode: false,
    editIsDraggable: false,
    editIsResizable: false,
  }

  constructor(props) {
    super(props);
    this.state = {
      open: false,
    };
  }

  // shouldComponentUpdate(nextProps, nextState) {
  //   const {
  //     editMode,
  //     editIsDraggable,
  //     editIsResizable,
  //   } = this.props;
  //   if (
  //     editMode !== nextProps.editMode
  //     || editIsDraggable !== nextProps.editIsDraggable
  //     || editIsResizable !== nextProps.editIsResizable
  //   ) {
  //     return true;
  //   }
  //   return false;
  // }

  onChangeEditMode = (e) => {
    const { dispatch, editMode } = this.props;
    if (editMode) {
      dispatch(disableEditMode());
    } else {
      dispatch(enableEditMode());
    }
  }

  onChangeEditIsDraggable = (e) => {
    const { dispatch, editIsDraggable } = this.props;
    if (editIsDraggable) {
      dispatch(disableEditIsDraggable());
    } else {
      dispatch(enableEditIsDraggable());
    }
  }

  onChangeEditIsResizable = (e) => {
    const { dispatch, editIsResizable } = this.props;
    if (editIsResizable) {
      dispatch(disableEditIsResizable());
    } else {
      dispatch(enableEditIsResizable());
    }
  }

  dispatchOpenAddVisualizationModal = () => {
    const { dispatch } = this.props;
    dispatch(openAddVisualizationModal());
  }

  dispatchInvalidateVisualizationsData = () => {
    const { dispatch, workspaceId } = this.props;
    console.log(workspaceId);
    dispatch(invalidateVisualizationsDataByWorkspaceId(workspaceId));
  }

  dispatchSaveOpenedProjectMeta = () => {
    const { dispatch } = this.props;
    dispatch(saveOpenedProjectLayout());
  }

  dispatchOpenChangeLayoutModal = () => {
    const { dispatch } = this.props;
    dispatch(openChangeLayoutModal());
  }
  // dispatchSaveNewLayout = () => {
  //   const { dispatch } = this.props;
  //   dispatch(saveNewLayout());
  // }

  dispatchOpenSaveLayoutModal = () => {
    const { dispatch } = this.props;
    dispatch(openSaveLayoutModal());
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
    const {
      open,
    } = this.state;
    const {
      editMode,
      editIsDraggable,
      editIsResizable,
    } = this.props;
    const {
      dispatch,
    } = this.props;
    // console.log('render');
    return (
      <div>
        <nav className="navbar" role="navigation" aria-label="main navigation">
          <div className={`container is-fluid is-marginless ${styles.row}`}>
            <div className="navbar-brand">
              <b className="navbar-item">Layout</b>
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
              <Button
                label="Add new chart"
                onPress={this.dispatchOpenAddVisualizationModal}
              />
              <Button
                label="Refresh data"
                onPress={this.dispatchInvalidateVisualizationsData}
              />
              <Button
                label="Change layout"
                onPress={this.dispatchOpenChangeLayoutModal}
              />
              <Button
                label="Save layout"
                onPress={this.dispatchOpenSaveLayoutModal}
              />
              <Button
                label="Save project"
                onPress={this.dispatchSaveOpenedProjectMeta}
              />
              <div className={`${styles.item}`}>
                <div className="field">
                  <input
                    className="switch is-large"
                    id="chk"
                    type="checkbox"
                    name="chk"
                    checked={editMode}
                    onChange={this.onChangeEditMode}
                  // onClick={e => this.onChangeEditMode(e)}
                  />
                  <label htmlFor="chk">Edit Layout</label>
                </div>
              </div>
              {editMode && (
                <div className={`${styles.item}`}>
                  <div className="field">
                    <input
                      className="switch is-large"
                      id="chk2"
                      type="checkbox"
                      name="chk2"
                      checked={editIsDraggable}
                      onChange={this.onChangeEditIsDraggable}
                    />
                    <label htmlFor="chk2">Draggable</label>
                  </div>
                </div>
              )}
              {editMode && (
                <div className={`${styles.item}`}>
                  <div className="field">
                    <input
                      className="switch is-large"
                      id="chk3"
                      type="checkbox"
                      name="chk3"
                      checked={editIsResizable}
                      onChange={this.onChangeEditIsResizable}
                    />
                    <label htmlFor="chk3">Resizable</label>
                  </div>
                </div>
              )}
            </div>
          </div>
        </nav>
      </div>
    );
  }
}

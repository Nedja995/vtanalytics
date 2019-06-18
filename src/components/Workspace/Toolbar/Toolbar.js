import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import styles from './styles.css';
import Button from './Button';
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
class Toolbar extends PureComponent {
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
    // this.closeMenuBar();
    if (editMode) {
      dispatch(disableEditMode());
    } else {
      dispatch(enableEditMode());
    }
  }

  onChangeEditIsDraggable = (e) => {
    const { dispatch, editIsDraggable } = this.props;
    // this.closeMenuBar();
    if (editIsDraggable) {
      dispatch(disableEditIsDraggable());
    } else {
      dispatch(enableEditIsDraggable());
    }
  }

  onChangeEditIsResizable = (e) => {
    const { dispatch, editIsResizable } = this.props;
    // this.closeMenuBar();
    if (editIsResizable) {
      dispatch(disableEditIsResizable());
    } else {
      dispatch(enableEditIsResizable());
    }
  }

  dispatchOpenAddVisualizationModal = () => {
    const { dispatch } = this.props;
    this.closeMenuBar();
    dispatch(openAddVisualizationModal());
  }

  dispatchInvalidateVisualizationsData = () => {
    const { dispatch, workspaceId } = this.props;
    this.closeMenuBar();
    dispatch(invalidateVisualizationsDataByWorkspaceId(workspaceId));
  }

  dispatchSaveOpenedProjectMeta = () => {
    const { dispatch } = this.props;
    this.closeMenuBar();
    dispatch(saveOpenedProjectLayout());
  }

  dispatchOpenChangeLayoutModal = () => {
    const { dispatch } = this.props;
    this.closeMenuBar();
    dispatch(openChangeLayoutModal());
  }
  // dispatchSaveNewLayout = () => {
  //   const { dispatch } = this.props;
  //   dispatch(saveNewLayout());
  // }

  dispatchOpenSaveLayoutModal = () => {
    const { dispatch } = this.props;
    this.closeMenuBar();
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
      <nav className="navbar is-light" role="navigation" aria-label="main navigation" style={{ zIndex: 1 }}>
        <div className="navbar-brand">
          {/* <b className="navbar-item">Layout</b> */}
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
            isLink
            title="Refresh"
            icon="fa-sync"
                // onlyIcon
            onPress={this.dispatchInvalidateVisualizationsData}
          />
          {/* PROJECT  */}
          <div className="navbar-item has-dropdown is-hoverable has-margin-5">
            <a className="navbar-link">
                Project
            </a>
            <div className="navbar-dropdown has-width-200">
              <Button
                isLink
                title="Save default layout"
                icon="fa-save"
                onPress={this.dispatchSaveOpenedProjectMeta}
              />
            </div>
          </div>
          {/* LAYOUT  */}
          <div className="navbar-item has-dropdown is-hoverable has-margin-5">
            <a className="navbar-link">
                Layout
            </a>

            <div className="navbar-dropdown has-width-200">
              <Button
                isLink
                title="Change"
                onPress={this.dispatchOpenChangeLayoutModal}
              />
              <Button
                isLink
                title="Add Chart"
                onPress={this.dispatchOpenAddVisualizationModal}
              />
              <hr className="navbar-divider" />
              <div className={`${styles.item} has-margin-10`}>
                <div className="field">
                  <input
                    className="switch"
                    id="chk"
                    type="checkbox"
                    name="chk"
                    checked={editMode}
                    onChange={this.onChangeEditMode}
                  />
                  <label htmlFor="chk">Edit Layout</label>
                </div>
              </div>
              {editMode && (
              <div className={`${styles.item} has-margin-10`}>
                <div className="field">
                  <input
                    className="switch"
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
              <div className={`${styles.item} has-margin-10`}>
                <div className="field">
                  <input
                    className="switch"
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
              <hr className="navbar-divider" />
              <Button
                isLink
                title="Save Layout"
                // icon="fa-plus-square"
                onPress={this.dispatchOpenSaveLayoutModal}
              />
            </div>
          </div>
          {/* <div className="navbar-end buttons">
            <Button
              isLink
              title="Save Project"
              icon="fa-save"
              onPress={this.dispatchSaveOpenedProjectMeta}
            />
            <Button
              isLink
              title="Save Layout"
              icon="fa-plus-square"
              onPress={this.dispatchOpenSaveLayoutModal}
            />
          </div> */}
        </div>

      </nav>
    );
  }
}

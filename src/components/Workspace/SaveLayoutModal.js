/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/prefer-stateless-function */

import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { connect } from 'react-redux';
import _ from 'lodash';
import {
  openSaveLayoutModal,
  closeSaveLayoutModal,
  // save
} from '../../redux/actions/ui-workspace';
import {
  saveNewLayout,
} from '../../redux/actions/layouts';
import {
  selectShowSaveLayoutModal,
} from '../../redux/reducers/ui-workspace';

const emptyFunction = () => { };

export default @connect(state => ({
  isActive: selectShowSaveLayoutModal(state),
}))
class SaveLayoutModal extends Component {
  static defaultProps = {
    dispatch: () => { },
    isActive: false,
  };

  static propTypes = {
    dispatch: PropTypes.func,
    isActive: PropTypes.bool,
  };

  constructor(props) {
    super(props);
    this.state = {
      error: '',
      errorMsg: '',
    };
  }

  onClose = () => {
    const { dispatch } = this.props;
    dispatch(closeSaveLayoutModal());
  }

  onOpen = () => {
    const { dispatch } = this.props;
    dispatch(openSaveLayoutModal());
  }

  handleSubmit = async (e) => {
    console.log(e);
    if (e && e.preventDefault) e.preventDefault();
    const loginData = new FormData(e.target);
    const name = loginData.get('name');
    const { dispatch } = this.props;
    dispatch(saveNewLayout(name));
  }

  render() {
    const {
      isActive,
    } = this.props;
    const {
      error,
      errorMsg,
    } = this.state;
    return (
      <div className={isActive ? 'modal is-active' : 'modal'}>
        <div
          className="modal-background"
          role="button"
          tabIndex="0"
          onClick={this.onClose}
          onKeyUp={emptyFunction}
        />
        <div className="modal-content">
          <div className="is-fullwidth">
            <div className="column is-fullwidth">
              <div className="box">
                <h1 className="title">Start new project</h1>
                <form onSubmit={this.handleSubmit}>
                  <div className="field">
                    <label className="label" htmlFor="name">
                      Layout name
                      <div className="control">
                        <input
                          defaultValue="name"
                          id="name"
                          name="name"
                          className={`input ${error === 'name' ? 'is-danger' : ''}`}
                          type="text"
                          placeholder="Enter layout name"
                        />
                      </div>
                    </label>
                  </div>
                  <div className="field is-grouped">
                    <div className="control">
                      <button type="submit" className="button is-link">Start</button>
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
        </div>
        <button
          type="button"
          className="modal-close is-large"
          aria-label="close"
          onClick={this.onClose}
        />
      </div>
    );
  }
}

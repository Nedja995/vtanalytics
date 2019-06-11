/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/prefer-stateless-function */

import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { connect } from 'react-redux';
import _ from 'lodash';
import {
  openSaveLayoutModal,
  closeSaveLayoutModal,
  setLayout,
  // save
} from '../../actions/workspace';
import {
  saveNewLayout,
} from '../../actions/metaData';
import {
  fetchLayouts,
} from '../../actions/layouts';
import {
  selectIsActiveChangeLayoutModal,
  selectLayoutsList,
} from '../../selectors';

const emptyFunction = () => { };


const Button = (props) => {
  const { name, id, onClick, ...other } = props;
  console.log(props);
  return (
    <div className="card" {...other}>
      <div className="card-content">

        <p className="title is-4">{name}</p>
        <button
          type="button"
          className="navbar-item button is-primary"
          onClick={() => onClick(id)}
        >
          Set
        </button>
      </div>
    </div>
  );
};
Button.defaultProps = {
};
Button.propTypes = {

};
export default @connect(state => {
  const props = {
    isActive: selectIsActiveChangeLayoutModal(state),
    layouts: selectLayoutsList(state),
  };
  console.log(props);
  return props;
})
class ChangeLayoutModal extends Component {
  static defaultProps = {
    dispatch: () => { },
    isActive: false,
    layouts: [],
  };

  static propTypes = {
    dispatch: PropTypes.func,
    isActive: PropTypes.bool,
    layouts: PropTypes.array,
  };

  constructor(props) {
    super(props);
    console.log(props.layouts);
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

  dispatchSetLayout = (id) => {
    const { dispatch } = this.props;
    console.log(id);
    dispatch(setLayout(id));
  }

  render() {
    const {
      isActive,
      layouts
    } = this.props;
    const {
      error,
      errorMsg,
      //  layouts,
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
          <div className="list">
            {layouts.map((item, i) => (
              <Button
                key={i.toString()}
                name={item.name}
                id={item.id}
                onClick={this.dispatchSetLayout}
              />
            ))}
          </div>

        </div>
        <button
          type="button"
          className="modal-close is-large"
          aria-label="close"
          onClick={this.onClose}
        />
      </div >
    );
  }
}

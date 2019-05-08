/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/prefer-stateless-function */

import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Button from './Button';
import MakeVizButton from './MakeVizButton';
import { getSpecs } from '../TwitterVizualization';

const vis = getSpecs();

class AddVisual extends Component {
  constructor(props) {
    super(props);
    this.state = {
    //   isActive: false,
    };
  }

  render() {
    const {
      isActive,
      onClose,
      onAdd,
    } = this.props;
    return (
      <div className={isActive ? 'modal is-active' : 'modal'}>
        <div
          className="modal-background"
          role="button"
          tabIndex="0"
          onClick={onClose}
          onKeyUp={() => {}}
        />
        <div className="modal-content">

          <div className="list">
            <MakeVizButton onClick={() => {}} />
            {vis.map((item, i) => (
              <Button
                key={i.toString()}
                vis={item}
                onClick={() => onAdd(item)}
              />
            ))}
          </div>

        </div>
        <button
          type="button"
          className="modal-close is-large"
          aria-label="close"
          onClick={onClose}
        />
      </div>
    );
  }
}
AddVisual.defaultProps = {
  isActive: false,
  // eslint-disable-next-line no-shadow
  onAdd: (vis) => { console.log(`add visual ${vis.type}`); },
};
AddVisual.propTypes = {
  isActive: PropTypes.bool,
  // eslint-disable-next-line react/require-default-props
  onClose: PropTypes.func,
  onAdd: PropTypes.func,
};
export default AddVisual;

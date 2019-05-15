/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/prefer-stateless-function */

import React, { Component } from 'react';
import PropTypes from 'prop-types';
import Button from './Button';
import MakeVizButton from './MakeVizButton';
import { withFirebase } from '../Firebase';
import { replaceSchemaSymbol, dictToArray } from '../../libs/database';

class AddVisual extends Component {
  constructor(props) {
    super(props);
    this.state = {
    //   isActive: false,
      visualizations: [],
    };
  }

  componentDidMount() {
    const { firebase } = this.props;
    const { db } = firebase;
    db.ref('Visualizations/Twitter').on('value', this.onServerData);
  }

  componentWillUnmount() {
    const { firebase } = this.props;
    const { db } = firebase;
    db.ref('Visualizations/Twitter').off('value', this.onServerData);
  }

  onServerData = (snapshot) => {
    const visualizationsDict = snapshot.val();
    // console.log('onServerData');
    // console.log(visualizationsDict);
    const visualizations = dictToArray(visualizationsDict);

    // visualizations.forEach((element) => { element.key = element.name; });
    this.setState({ visualizations });
  }

  render() {
    const {
      isActive,
      onClose,
      onAdd,
    } = this.props;
    const {
      visualizations,
    } = this.state;
    // console.log(visualizations);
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
            {visualizations && visualizations.map((item, i) => (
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
  onClose: () => {},
};
AddVisual.propTypes = {
  isActive: PropTypes.bool,
  onClose: PropTypes.func,
  onAdd: PropTypes.func,
  // eslint-disable-next-line react/forbid-prop-types
  firebase: PropTypes.object.isRequired,
};
export default withFirebase(AddVisual);

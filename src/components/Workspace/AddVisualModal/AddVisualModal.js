/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/prefer-stateless-function */

import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { connect } from 'react-redux';
import _ from 'lodash';
import Button from './Button';
import MakeVizButton from './MakeVizButton';
// import { withFirebase } from '../Firebase';
// import { replaceSchemaSymbol, dictToArray } from '../../libs/database';

// import {
//   addVisualization,
// } from '../../../actions/workspace';
import {
  openAddVisualizationModal,
  closeAddVisualizationModal,
} from '../../../redux/actions/ui-workspace';

import {
  showAddVisualizationModal,
} from '../../../redux/reducers/ui-workspace';
import {
  selectVisualizationsList,
} from '../../../redux/reducers/visualizations';
import {
  addUiVisualization,
} from '../../../redux/actions/ui-visualizations';

const emptyFunction = () => {};

export default @connect(state => ({
  isActive: showAddVisualizationModal(state),
  visualizations: selectVisualizationsList(state),
}))
class AddVisualModal extends Component {
  static defaultProps = {
    dispatch: () => {},
    isActive: false,
    visualizations: [],
  };

  static propTypes = {
    dispatch: PropTypes.func,
    isActive: PropTypes.bool,
    // eslint-disable-next-line react/forbid-prop-types
    visualizations: PropTypes.array,
  };

  constructor(props) {
    super(props);
    // console.log(props);
    this.state = {
    //   isActive: false,
      // visualizations: [],
    };
  }

  componentDidMount() {
    // const { firebase } = this.props;
    // const { db } = firebase;
    // db.ref('Visualizations/Twitter').on('value', this.onServerData);
  }

  componentWillUnmount() {
    // const { firebase } = this.props;
    // const { db } = firebase;
    // db.ref('Visualizations/Twitter').off('value', this.onServerData);
  }

  // onServerData = (snapshot) => {
  //   const visualizationsDict = snapshot.val();
  //   // console.log('onServerData');
  //   // console.log(visualizationsDict);
  //   const visualizations = dictToArray(visualizationsDict);

  //   // visualizations.forEach((element) => { element.key = element.name; });
  //   this.setState({ visualizations });
  // }
  onClose = () => {
    const { dispatch } = this.props;

    dispatch(closeAddVisualizationModal());
  }

  onOpen = () => {
    const { dispatch } = this.props;
    dispatch(openAddVisualizationModal());
  }

  onAddVisualization = (id) => {
    const { dispatch } = this.props;
    dispatch(addUiVisualization(id));
  }

  render() {
    const {
      isActive,
      visualizations,
    } = this.props;
    // const {
    //   visualizations,
    // } = this.state;
    // console.log(visualizations);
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
            <MakeVizButton onClick={emptyFunction} />
            {visualizations.map((item, i) => (
              <Button
                key={i.toString()}
                vis={item}
                onClick={this.onAddVisualization}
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
      </div>
    );
  }
}

/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/prefer-stateless-function */

import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { connect } from 'react-redux';
import _ from 'lodash';
import Button from './Button';
// import MakeVizButton from './MakeVizButton';
// import { withFirebase } from '../Firebase';
// import { replaceSchemaSymbol, dictToArray } from '../../libs/database';
import {
  OPEN_ADD_VISUALIZATION_MODAL,
  CLOSE_ADD_VISUALIZATION_MODAL,
  ADD_VISUALIZATION,
} from '../../../constants/action-types';

export default @connect(state => ({
  isActive: _.get(state.projectview, 'showAddVisualizationModal', false),
  visualizations: _.get(state.data, 'visualizations', []),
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
    console.log(props.visualizations);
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
    dispatch({ type: CLOSE_ADD_VISUALIZATION_MODAL });
  }

  onOpen = () => {
    const { dispatch } = this.props;
    dispatch({ type: OPEN_ADD_VISUALIZATION_MODAL });
  }

  onAddVisualization = (visualization) => {
    const { dispatch } = this.props;
    dispatch({ type: ADD_VISUALIZATION, visualization });
  }

  render() {
    const {
      isActive,
      visualizations,
    } = this.props;
    // const {
    //   visualizations,
    // } = this.state;
    console.log(visualizations);
    return (
      <div className={isActive ? 'modal is-active' : 'modal'}>
        <div
          className="modal-background"
          role="button"
          tabIndex="0"
          onClick={() => this.onClose()}
          onKeyUp={() => {}}
        />
        <div className="modal-content">

          <div className="list">
            {/* <MakeVizButton onClick={() => {}} /> */}
            {visualizations.map((item, i) => (
              <Button
                key={i.toString()}
                vis={item}
                onClick={vis => this.onAddVisualization(vis)}
              />
            ))}
          </div>

        </div>
        <button
          type="button"
          className="modal-close is-large"
          aria-label="close"
          onClick={() => this.onClose()}
        />
      </div>
    );
  }
}

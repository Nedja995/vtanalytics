/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/prefer-stateless-function */

import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { connect } from 'react-redux';
import Button from './Button';
// import MakeVizButton from './MakeVizButton';
// import { withFirebase } from '../Firebase';
import { replaceSchemaSymbol, dictToArray } from '../../libs/database';

export default @connect(state => ({
  isActive: _.get(state.addvisual, 'addChartModal', false),
}))
class AddVisual extends Component {
  static defaultProps = {
    dispatch: () => {},
    isActive: false,
  };

  static propTypes = {
    dispatch: PropTypes.func,
    isActive: PropTypes.bool,
  };

  constructor(props) {
    super(props);
    this.state = {
    //   isActive: false,
      visualizations: [],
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
    dispatch({ type: 'CLOSE_ADD_CHART_MODAL' });
  }

  onOpen = () => {
    const { dispatch } = this.props;
    dispatch({ type: 'OPEN_ADD_CHART_MODAL' });
  }

  render() {
    const {
      isActive,
      dispatch,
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
          onClick={() => this.onClose()}
          onKeyUp={() => {}}
        />
        <div className="modal-content">

          <div className="list">
            {/* <MakeVizButton onClick={() => {}} /> */}
            {visualizations && visualizations.map((item, i) => (
              <Button
                key={i.toString()}
                vis={item}
                onClick={() => this.onOpen()}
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

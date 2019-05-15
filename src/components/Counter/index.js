/* eslint-disable max-len */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import _ from 'lodash';
import { connect } from 'react-redux';
import classNames from 'classnames';
import GuestLayout from '../guest-layout';
import { decrementCounter, incrementCounter } from './actions';

export default @connect(state => ({
  counterValue: _.get(state.counter, 'count', 0),
}))
class Counter extends Component {
  static propTypes = {
    dispatch: PropTypes.func,
    counterValue: PropTypes.number,
  };

  static defaultProps = {
    dispatch: () => { },
    counterValue: 0,
  };

  incrementCounter(e) {
    const { dispatch } = this.props;
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    dispatch(incrementCounter());
  }

  decrementCounter(e) {
    const { dispatch } = this.props;
    if (e && e.preventDefault) {
      e.preventDefault();
    }
    dispatch(decrementCounter());
  }


  render() {
    const { counterValue } = this.props;
    return (
      <GuestLayout>

        <div className="container p-l-md p-r-md">
          <h5 className="title is-5">
            Hello
          </h5>
          <div>
            <button type="button" onClick={e => this.incrementCounter(e)} className="button">
              Increment Counter
            </button>
          </div>
        </div>
        <div>
          <button type="button" onClick={e => this.decrementCounter(e)} className="button">
            Decrement Counter
          </button>
        </div>
        <h2>
          {' '}
          {counterValue}
        </h2>
      </GuestLayout>
    );
  }
}

// export default connect(state => ({
//   counterValue: _.get(state.counter, 'count', 0),
// }))(Counter);

// const mapStateToProps = state => ({
//   ...state,
// });
// const mapStateToProps = state => ({ counterValue: _.get(state.counter, 'count', 0) });
// export default connect(mapStateToProps)(Counter);

// const mapDispatchToProps = dispatch => ({
//   decrementCounter: () => dispatch(decrementCounter()),
//   incrementCounter: () => dispatch(incrementCounter()),
// });
// export default connect(mapStateToProps, mapDispatchToProps)(Counter);


// Counter.propTypes = {
//   title: PropTypes.string.isRequired,
//   description: PropTypes.string.isRequired,
//   link: PropTypes.string.isRequired,
// };

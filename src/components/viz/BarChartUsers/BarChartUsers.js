import React, { Component } from 'react';
import ReactResizeDetector from 'react-resize-detector';
import Vega from 'react-vega';
import PropTypes from 'prop-types';
import spec from './spec';
import styles from './styles.css';

const barData = {
  table: [
    { category: 'User neki', amount: 28 },
    { category: 'blabla', amount: 55 },
    { category: 'hahahah', amount: 43 },
    { category: 'dfdsdfds', amount: 91 },
    { category: '43fscdcs', amount: 81 },
    { category: 'hyjt', amount: 53 },
    { category: 'nedjaa', amount: 19 },
    { category: 'lolololo', amount: 87 },
  ],
};

class BarChartUsers extends Component {
  // Set default props
  static defaultProps = {
    width: 500,
    height: 300,
  }

  constructor(props) {
    super(props);
    this.state = {
      width: props.width,
      height: props.height,
    };
  }

  onResize = (width, height) => {
    this.setState({
      width,
      height,
    });
  }

  render() {
    const {
      width,
      height,
    } = this.state;

    return (
      <div
        id={`#${this.props.id}`}
        className={`${styles.max}`}
        // ref={c => (this.container = c)}
        // {...this.props}
      >
        <Vega
          spec={spec}
          width={width}
          height={height}
          data={barData}
        />
        <ReactResizeDetector handleWidth handleHeight onResize={this.onResize} />
      </div>
    );
  }
}
BarChartUsers.propTypes = {
  width: PropTypes.number,
  height: PropTypes.number,
  // eslint-disable-next-line react/forbid-prop-types
  url: PropTypes.array,
};

export default BarChartUsers;

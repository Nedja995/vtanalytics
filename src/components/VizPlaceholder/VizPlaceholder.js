/* eslint-disable react/prefer-stateless-function */
import React, { Component } from 'react';
// import ReactResizeDetector from 'react-resize-detector';
import PropTypes from 'prop-types';
import styles from './styles.css';

class VizPlaceholder extends Component {
    // Set default props
    static defaultProps = {
      width: 600,
      height: 600,
    }

    // refCallback = (element) => {
    //   this.container = element;
    // };


    render() {
      const {
        // eslint-disable-next-line react/prop-types
        children,
      } = this.props;
      return (
        <div
          // ref={c => (this.container = c)}
          {...this.props}
          className={`${styles.gray}`}
        >
          {children}
          {/* <ReactResizeDetector handleWidth handleHeight onResize={this.onResize} /> */}
        </div>
      );
    }
}
VizPlaceholder.propTypes = {
  // eslint-disable-next-line react/forbid-prop-types
  // children: PropTypes.array.isRequired,
  width: PropTypes.number,
  height: PropTypes.number,
};
export default VizPlaceholder;

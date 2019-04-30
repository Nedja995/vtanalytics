/* eslint-disable react/prefer-stateless-function */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import ReactResizeDetector from 'react-resize-detector';
import Vega from 'react-vega';
import VegaLite from 'react-vega-lite';
import { Handler } from 'vega-tooltip';
import styles from './styles.css';

const tooltipOptions = {
  theme: 'custom',
};

class Visualization extends Component {
    // Set default props
    static defaultProps = {
      isVegaLite: false,
      width: 600,
      height: 600,
      filters: { bool: { must: [] } },
      // eslint-disable-next-line no-unused-vars
      onFilter: (...args) => {},
    }

    constructor(props) {
      super(props);
      this.state = {
        width: props.width,
        height: props.height,
        data: [],
      };
    }

    async componentDidMount() {
      const {
        fetchData,
        filters,
      } = this.props;
      this.setState({ data: await fetchData(filters) });
    }

    onResize = (width, height) => {
      this.setState({
        width,
        height,
      });
    }

    render() {
      const {
        // eslint-disable-next-line react/prop-types
        spec,
        title,
        onFilter,
        isVegaLite,
      } = this.props;
      const {
        width,
        height,
        data,
      } = this.state;

      return (
        <div
          {...this.props}
          className={`${styles.gray}`}
        >
          <div
            className={`${styles.max}`}
          >
            <div className={`${styles.title}`}>{title}</div>
            {isVegaLite
              ? (
                <Vega
                  spec={spec}
                  width={width}
                  height={height}
                  tooltip={new Handler(tooltipOptions).call}
                  data={{ table: data }}
                  onSignalClick={onFilter}
                />
              )
              : (
                <VegaLite
                  spec={spec}
                  width={width}
                  height={height}
                  data={{ values: data }}
                />
              )
          }
            <ReactResizeDetector handleWidth handleHeight onResize={this.onResize} />
          </div>
        </div>
      );
    }
}
Visualization.propTypes = {
  title: PropTypes.string.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  spec: PropTypes.object.isRequired,
  fetchData: PropTypes.func.isRequired,
  filters: PropTypes.objectOf({ bool: { must: [] } }),
  isVegaLite: PropTypes.bool,
  onFilter: PropTypes.func,
  width: PropTypes.number,
  height: PropTypes.number,
};
export default Visualization;

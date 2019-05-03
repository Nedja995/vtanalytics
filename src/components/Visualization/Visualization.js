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
      // filters: { bool: { must: [] } },
      filters: [],
      paddingVertical: 0,
      paddingHorizontal: 60,
      // eslint-disable-next-line no-unused-vars
      onFilter: (...args) => {},
    }

    constructor(props) {
      super(props);
      // console.log('constr');
      // console.log(props.elasticsearch);
      this.state = {
        width: props.width,
        height: props.height,
        data: [],
      };
    }

    componentDidMount() {
      const {
        filters,
        elasticsearch,
        index,
      } = this.props;
      // console.log('mounted');
      this.fetchDataEs(elasticsearch, index).then((res) => {
        // console.log(`loaded data${res}`);
        this.setState({ data: res });
      });
    }

    onResize = (width, height) => {
      this.setState({
        width,
        height,
      });
    }

    fetchDataEs = async () => {
      const {
        elasticsearch,
        index,
      } = this.props;
      let { visSpec } = this.props;
      if (visSpec.prepaireBody) {
        visSpec = visSpec.prepaireBody(visSpec);
        // console.log(visSpec);
      }
      const query = {
        index,
        body: visSpec.queryBody,
      };
      const resp = await elasticsearch.search(query);
      const { data } = visSpec.getData(resp);
      // console.log(data);
      return data;
    }


    render() {
      const {
        // eslint-disable-next-line react/prop-types
        visSpec,
        title,
        onFilter,
        isVegaLite,
        paddingVertical,
        paddingHorizontal,
      } = this.props;
      const {
        width,
        height,
        data,
      } = this.state;
      // console.log(data);
      return (
        <div
          // {...this.props}
          className={`${styles.root}`}
        >
          {/* <div
            className={`${styles.max}`}
          > */}
          <div className={`${styles.title}`}>{title}</div>
          {isVegaLite
            ? (
              <VegaLite
                spec={visSpec.spec}
                width={width}
                height={height}
                data={{ values: data }}
              />
            )
            : (
              <Vega
                spec={visSpec.spec}
                width={width - paddingVertical}
                height={height - paddingHorizontal}
                tooltip={new Handler(tooltipOptions).call}
                data={{ table: data }}
              />
            )
          }
          <ReactResizeDetector handleWidth handleHeight onResize={this.onResize} />
          {/* </div> */}
        </div>
      );
    }
}
Visualization.propTypes = {
  title: PropTypes.string.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  // spec: PropTypes.object.isRequired,
  visSpec: PropTypes.shape({
    isVegaLite: PropTypes.bool,
    queryBody: PropTypes.object.isRequired,
    getData: PropTypes.func.isRequired,
    spec: PropTypes.object.isRequired,
  }).isRequired,
  // eslint-disable-next-line react/require-default-props
  fetchData: PropTypes.func,
  // eslint-disable-next-line react/forbid-prop-types
  elasticsearch: PropTypes.object.isRequired,
  index: PropTypes.string.isRequired,
  filters: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequried,
    value: PropTypes.any.isRequired,
  })),
  isVegaLite: PropTypes.bool,
  onFilter: PropTypes.func,
  width: PropTypes.number,
  height: PropTypes.number,
  paddingVertical: PropTypes.number,
  paddingHorizontal: PropTypes.number,
};
export default Visualization;

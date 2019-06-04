import React, { Component, PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';

import ReactResizeDetector from 'react-resize-detector';

import Vega from 'react-vega';
import VegaLite from 'react-vega-lite';
import { Handler } from 'vega-tooltip';

import _ from 'lodash';
import styles from './styles.css';
import getFiltersQuery from './filters';
import LoadingSpinner from '../LoadingSpinner';

import {
  fetchVisualizationData,
} from '../../actions/workspace';
import {
  fetchEditorVisualizationData,
} from '../../actions/editorVisual';
import {
  selectVisualizationEditor,
  selectOpenedProjectVisualization,
} from '../../selectors';

const tooltipOptions = {
  theme: 'custom',
};

const isNullOrEmpty = str => str === undefined || str.length === 0;

const mapStateToProps = (state, ownProps) => {
  // console.log(ownProps);
  const {
    id,
    visSpec,
    editorMode,
  } = ownProps;
  if (editorMode) {
    // EDITOR MODE PROPS
    const visualizationEditor = selectVisualizationEditor(state);
    const {
      invalidateData,
      data,
      isLoading,
    } = visualizationEditor;
    return ({
      id,
      isLoading,
      data,
      visSpec,
      invalidateData,
    });
  }
  const visualization = selectOpenedProjectVisualization(state, id);
  const {
    invalidateData,
    isLoading,
  } = visualization;
  return ({
    id,
    isLoading,
    data: (visualization && visualization.data) || [],
    visSpec,
    invalidateData,
  });
};
export default @connect(mapStateToProps)
class Visualization extends Component {
  static propTypes = {
    title: PropTypes.string.isRequired,
    isLoading: PropTypes.bool,
    editorMode: PropTypes.bool,
    id: PropTypes.number.isRequired,
    invalidateData: PropTypes.bool,
    esindex: PropTypes.string.isRequired,
    // eslint-disable-next-line react/forbid-prop-types
    visSpec: PropTypes.object.isRequired,
    // eslint-disable-next-line react/require-default-props
    dispatch: PropTypes.func,
    // eslint-disable-next-line react/forbid-prop-types
    data: PropTypes.array,
    // filters: PropTypes.arrayOf(PropTypes.shape({
    //   name: PropTypes.string,
    //   value: PropTypes.any,
    // })),
    addFilter: PropTypes.func,
    width: PropTypes.number,
    height: PropTypes.number,
    paddingVertical: PropTypes.number,
    paddingHorizontal: PropTypes.number,
  };

    static defaultProps = {
      width: 600,
      height: 600,
      dispatch: () => {},
      invalidateData: true,
      editorMode: false,
      // uuid: '',
      // filters: [],
      // eslint-disable-next-line no-unused-vars
      addFilter: ({ name, value }) => {},
      paddingVertical: 0,
      paddingHorizontal: 5,
      isLoading: false,
      data: [],
    }

    constructor(props) {
      super(props);
      this.state = {
        width: props.width,
        height: props.height,

      };
    }

    componentDidMount() {
      // const {
      //   dispatch,
      //   id,
      //   esindex,
      //   visSpec,
      // } = this.props;
      // dispatch(fetchVisualizationData(id, esindex, visSpec));
      // this.fetchDataEs().then((res) => {
      //   this.setState({ data: res });
      // });
    }

    shouldComponentUpdate(nextProps, nextState) {
      const {
        width,
        height,
      } = this.state;
      const {
        data,
        isLoading,
        editorMode,
      } = this.props;
      const {
        // For data fetching
        esindex,
        visSpec,
        dispatch,
        id,
        invalidateData,
      } = nextProps;
      if (invalidateData) {
        if (editorMode) {
          dispatch(
            fetchEditorVisualizationData(esindex, visSpec),
          );
        } else {
          dispatch(
            fetchVisualizationData(id, esindex, visSpec),
          );
        }
      }
      if (
        width !== nextState.width
        || height !== nextState.height
        || !_.isEqual(data, nextProps.data)
        || isLoading !== nextProps.isLoading
        || editorMode !== nextProps.editorMode
      ) {
        return true;
      }
      return false;
    }

    // componentDidUpdate() {
    //   const {
    //   //   visSpec,
    //     invalidateData,
    //     dispatch,
    //     id,
    //     esindex,
    //     visSpec,
    //     editorMode,
    //   } = this.props;
    //   // if (invalidateData) {
    //   //   if (editorMode) {
    //   //     dispatch(
    //   //       fetchEditorVisualizationData(esindex, visSpec),
    //   //     );
    //   //   } else {
    //   //     dispatch(
    //   //       fetchVisualizationData(id, esindex, visSpec),
    //   //     );
    //   //   }
    //   // }
    //   // if (// elasticsearch !== prevProps.elasticsearch
    //   //   !_.isEqual(filters, prevProps.filters)
    //   //  || !_.isEqual(visSpec, prevProps.visSpec)
    //   // ) {
    //   //   // this.fetchDataEs().then(res => this.setState({ data: res }));
    //   // }
    // }


    onResize = (width, height) => {
      this.setState({
        width,
        height,
      });
    }

    // fetchDataEs = async () => {
    //   const {
    //     elasticsearch,
    //     index,
    //     filters,
    //   } = this.props;
    //   let { visSpec } = this.props;
    //   const esQueryBody = Object.assign({}, visSpec.esQueryBody);
    //   if (visSpec.prepaireBody) {
    //     visSpec = visSpec.prepaireBody(visSpec);
    //   }
    //   const query = {
    //     index,
    //     body: esQueryBody,
    //   };
    //   let filtered = query;
    //   if (!visSpec.ignoreFilters) {
    //     filtered = getFiltersQuery(filtered, filters);
    //   }
    //   const resp = await elasticsearch.search(filtered);
    //   const data = _.get(resp, visSpec.responseDataPath, []);
    //   return data;
    // }

    onSignalClick = (...args) => {
      const { visSpec } = this.props;
      if (!isNullOrEmpty(visSpec.filterName)) {
        if ('key' in args[1]) {
          // HANDLE USUAL CLICK EVENTS
          const { addFilter } = this.props;
          addFilter({ name: visSpec.filterName, value: args[1].key });
        } else if ('yearmonthdate_key_as_string' in args[1]) {
          // HANDLE DATETIME RANGE EVENT
          const from = args[1].yearmonthdate_key_as_string[0];
          const to = args[1].yearmonthdate_key_as_string[1];
          this.from = from;
          this.to = to;
        } else {
          this.from = undefined;
          this.to = undefined;
        }
      }
    };

    onMouseUp = () => {
      const {
        visSpec,
        addFilter,
      } = this.props;
      if (visSpec.type !== 'DatetimeChart') {
        return;
      }
      const { from } = this;
      const { to } = this;
      addFilter({ name: visSpec.filterName, value: [from, to] });
    }

    render() {
      const {
        visSpec,
        title,
        data,
        isLoading,
      } = this.props;
      const {
        paddingVertical,
        paddingHorizontal,
      } = this.props;
      const {
        width,
        height,
      } = this.state;

      const isVegaLite = visSpec.isVegaLite || false;
      // // Add high level spec props
      // if (visSpec.paddingHorizontal) {
      //   paddingHorizontal += visSpec.paddingHorizontal;
      // }
      // if (visSpec.paddingVertical) {
      //   paddingVertical += visSpec.paddingVertical;
      // }
      // console.log('render');
      return (
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions
        <div
          className={`${styles.root}`}
          onMouseUp={this.onMouseUp}
        >
          {isLoading && (<LoadingSpinner />)}

          <div className={`${styles.title}`}>{title}</div>
          {data && (isVegaLite
            ? (
              <VegaLite
                spec={visSpec.vegaSpec}
                width={width - paddingVertical}
                height={height - paddingHorizontal}
                data={{ values: data }}
                onSignalClick={this.onSignalClick}
              />
            )
            : (
              <Vega
                spec={visSpec.vegaSpec}
                width={width - paddingVertical}
                height={height - paddingHorizontal}
                data={{ table: data }}
                tooltip={new Handler(tooltipOptions).call}
                onSignalClick={this.onSignalClick}
              />
            ))
          }
          <ReactResizeDetector handleWidth handleHeight onResize={this.onResize} />
        </div>
      );
    }
}

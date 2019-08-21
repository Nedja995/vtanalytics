import React, { Component, PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';

import ReactResizeDetector from 'react-resize-detector';

import Vega from 'react-vega';
import VegaLite from 'react-vega-lite';
import { Handler } from 'vega-tooltip';
import _ from 'lodash';
import ErrorBar from './ErrorBar';

import styles from './styles.css';
// import getFiltersQuery from './filters';
import LoadingSpinner from '../LoadingSpinner';


import { fetchVisualizationData } from '../../redux/actions/ui-visualizations';
import {
  selectUiVisualizationDidInvalidate,
  selectUiVisualizationIsFetching,
  selectUiVisualizationVisualizationId,
  selectUiVisualizationWorkspacesId,
  selectUiVisualizationData,
  selectUiVisualizationError,
} from '../../redux/reducers/ui-visualizations';
import { selectVisualizationById } from '../../redux/reducers/visualizations';
import {
  selectWorkspaceESIndex,
  selectWorkspaceFilters,
} from '../../redux/reducers/workspaces';
import {
  selectEditorVisualDidInvalidateData,
  selectEditorVisualIsFetching,
  selectEditorVisualData,
  // selectEditorVisualEsIndex,
  // selectEditorVisualElasticsearch,
  // selectEditorVisualIsActiveSaveModal,
  selectEditorVisualJson,
  selectEditorVisualEsIndex,
  selectEditorEnableElasticsearch,
} from '../../redux/reducers/editor-visual';
import { addFilter, removeFilter } from '../../redux/actions/workspaces';
import { fetchEditorVisualizationData } from '../../redux/actions/editor-visual';

const tooltipOptions = {
  theme: 'custom',
};

const isNullOrEmpty = str => str === undefined || str.length === 0;

const mapStateToProps = (state, ownProps) => {
  // console.log(ownProps);
  const {
    id,
    // visualization,
    editorMode,
  } = ownProps;

  if (editorMode) {
    // EDITOR MODE PROPS
    // console.log('editor mode');
    const enableElasticsearch = selectEditorEnableElasticsearch(state);

    let data;
    if (enableElasticsearch) {
      data = selectEditorVisualData(state).data;
    }
    // console.log(data);
    return ({
      editorMode,
      id,
      isFetching: selectEditorVisualIsFetching(state),
      data,
      enableElasticsearch,
      esIndex: selectEditorVisualEsIndex(state),
      visualization: selectEditorVisualJson(state),
      didInvalidate: selectEditorVisualDidInvalidateData(state),
    });
  }

  const visId = selectUiVisualizationVisualizationId(state, id);
  const workspaceId = selectUiVisualizationWorkspacesId(state, id);
  // console.log(workspaceId);
  // const visualizations = selectUiVisualizationsByIds(state, id);
  const visualization = selectVisualizationById(state, visId);
  return ({
    id,
    workspaceId,
    isFetching: selectUiVisualizationIsFetching(state, id),
    data: selectUiVisualizationData(state, id),
    visualization,
    title: visualization.name,
    filters: selectWorkspaceFilters(state, workspaceId),
    didInvalidate: selectUiVisualizationDidInvalidate(state, id),
    esIndex: selectWorkspaceESIndex(state, workspaceId),
    error: selectUiVisualizationError(state, id),
  });
};
export default @connect(mapStateToProps)
class Visualization extends Component {
  static propTypes = {
    id: PropTypes.string.isRequired,
    workspaceId: PropTypes.string,
    // eslint-disable-next-line react/forbid-prop-types
    visualization: PropTypes.object.isRequired,

    title: PropTypes.string,
    elasticsearch: PropTypes.string,
    enableElasticsearch: PropTypes.bool,
    esIndex: PropTypes.string,
    isFetching: PropTypes.bool,
    editorMode: PropTypes.bool,
    error: PropTypes.string,
    // eslint-disable-next-line react/forbid-prop-types
    filters: PropTypes.array,
    // eslint-disable-next-line react/forbid-prop-types
    specification: PropTypes.object,
    didInvalidate: PropTypes.bool,
    // eslint-disable-next-line react/require-default-props
    dispatch: PropTypes.func,
    // eslint-disable-next-line react/forbid-prop-types
    data: PropTypes.array,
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
      workspaceId: '',
      title: '',
      didInvalidate: false,
      editorMode: false,
      specification: {},
      enableElasticsearch: true,
      elasticsearch: '',
      esIndex: '',
      error: '',
      filters: [],
      // uuid: '',
      // filters: [],
      // eslint-disable-next-line no-unused-vars
      addFilter: (filter) => {},
      paddingVertical: 80,
      paddingHorizontal: 40,
      isFetching: false,
      data: [],
    }

    constructor(props) {
      super(props);
      // console.log(props);
      this.state = {
        width: props.width,
        height: props.height,

      };
    }

    componentDidMount() {
      // const {
      //   dispatch,
      //   id,
      //   esIndex,
      //   visualization,
      // } = this.props;
      // dispatch(fetchVisualizationData(id, esIndex, visualization));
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
        isFetching,
        editorMode,
        filters,
      } = this.props;
      const {
        // For data fetching
        esIndex,
        visualization,
        dispatch,
        id,
        didInvalidate,
      } = nextProps;
      if (didInvalidate) {
        if (editorMode) {
          dispatch(
            fetchEditorVisualizationData(esIndex, visualization),
          );
        } else {
          dispatch(
            fetchVisualizationData(id),
          );
        }
      }
      if (!_.isEqual(filters, nextProps.filters)
        && !visualization.ignoreFilters) {
        dispatch(
          fetchVisualizationData(id),
        );
        return true;
      }
      if (
        width !== nextState.width
        || height !== nextState.height
        || !_.isEqual(data, nextProps.data)
        || isFetching !== nextProps.isFetching
        || editorMode !== nextProps.editorMode
      ) {
        return true;
      }
      return false;
    }

    // componentDidUpdate() {
    //   const {
    //   //   visualization,
    //     didInvalidate,
    //     dispatch,
    //     id,
    //     esIndex,
    //     visualization,
    //     editorMode,
    //   } = this.props;
    //   // if (didInvalidate) {
    //   //   if (editorMode) {
    //   //     dispatch(
    //   //       fetchEditorVisualizationData(esIndex, visualization),
    //   //     );
    //   //   } else {
    //   //     dispatch(
    //   //       fetchVisualizationData(id, esIndex, visualization),
    //   //     );
    //   //   }
    //   // }
    //   // if (// elasticsearch !== prevProps.elasticsearch
    //   //   !_.isEqual(filters, prevProps.filters)
    //   //  || !_.isEqual(visualization, prevProps.visualization)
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
    //   let { visualization } = this.props;
    //   const esQueryBody = Object.assign({}, visualization.esQueryBody);
    //   if (visualization.prepaireBody) {
    //     visualization = visualization.prepaireBody(visualization);
    //   }
    //   const query = {
    //     index,
    //     body: esQueryBody,
    //   };
    //   let filtered = query;
    //   if (!visualization.ignoreFilters) {
    //     filtered = getFiltersQuery(filtered, filters);
    //   }
    //   const resp = await elasticsearch.search(filtered);
    //   const data = _.get(resp, visualization.responseDataPath, []);
    //   return data;
    // }

    dispatchAddFilter = (filter) => {
      const { dispatch, workspaceId, visualization } = this.props;
      dispatch(addFilter(workspaceId, {
        name: filter.name,
        value: filter.value,
        esFilterQuery: visualization.esFilterQuery,
        filterValuesPath: visualization.filterValuesPath,
      }));
    };

    dispatchRemoveFilter = (filter) => {
      const { dispatch, workspaceId } = this.props;
      dispatch(
        removeFilter(
          workspaceId,
          filter,
        ),
      );
    };

    onSignalClick = (...args) => {
      const { visualization } = this.props;
      if (!isNullOrEmpty(visualization.filterName)) {
        if ('key' in args[1]) {
          // HANDLE USUAL CLICK EVENTS

          this.dispatchAddFilter({
            name: visualization.filterName,
            value: args[1].key,
          });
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
        visualization,
      } = this.props;
      if (visualization.type !== 'DatetimeChart') {
        return;
      }
      const { from } = this;
      const { to } = this;
      if (from === undefined
          || to === undefined) {
        this.dispatchRemoveFilter({
          name: 'daterange',
        });
      }
      this.dispatchAddFilter({
        name: visualization.filterName,
        value: [from, to],
      });
      // addFilter({ name: visualization.filterName, value: [from, to] });
    }

    render() {
      const {
        visualization,
        title,
        data,
        isFetching,
        error,
        openQickview,
        enableElasticsearch,
      } = this.props;
      const {
        paddingVertical,
        paddingHorizontal,
      } = this.props;
      const {
        width,
        height,
      } = this.state;
      const isVegaLite = visualization.isVegaLite || false;
      // // Add high level spec props
      // if (visualization.paddingHorizontal) {
      //   paddingHorizontal += visualization.paddingHorizontal;
      // }
      // if (visualization.paddingVertical) {
      //   paddingVertical += visualization.paddingVertical;
      // }
      // console.log(data);
      return (
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions
        <div
          className={`${styles.root}`}
          onMouseUp={this.onMouseUp}
        >
          {isFetching && (<LoadingSpinner />)}
          {error.length > 0 && ErrorBar(error)}
          {/* <StatusBar type="ERROR" text="HELLLOO" /> */}
          <div className={`${styles.title}`}>
           {title}
          </div>
          <button
            type="button"
            className={`button is-link ${styles.openQuickviewIcon}`}
            onClick={openQickview}
          >
            <span className="icon">
              <i className="fas fa-lg fa-cogs is-large" />
            </span>
          </button>

          {data && (isVegaLite
            ? (
              <VegaLite
                spec={visualization.vegaSpec}
                width={width - paddingVertical}
                height={height - paddingHorizontal}
                data={enableElasticsearch && { values: data }}
                onSignalClick={this.onSignalClick}
              />
            )
            : (
              <Vega
                spec={visualization.vegaSpec}
                width={width - paddingVertical}
                height={height - paddingHorizontal}
                data={enableElasticsearch && { table: data }}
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

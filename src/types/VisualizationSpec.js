/* eslint-disable import/prefer-default-export */
import PropTypes from 'prop-types';

const visualizationType = PropTypes.shape({
  // Curently identifying by this
  type: PropTypes.string.isRequired,
  // Elasticsearch
  esQueryBody: PropTypes.object.isRequired,
  responseDataPath: PropTypes.string.isRequired,
  // Vega specifiication
  vegaSpec: PropTypes.object.isRequired,
  isVegaLite: PropTypes.bool,
  // Base Infos
  name: PropTypes.string,
  description: PropTypes.string,
  thumbnail: PropTypes.string,
  // If have filter
  filterName: PropTypes.string,
  esFilterQuery: PropTypes.object,
  filterValuesPath: PropTypes.arrayOf(PropTypes.string),
  // Ignore filters
  ignoreFilters: PropTypes.bool,
  // Meta props
  uuid: PropTypes.string,
});

export { visualizationType };

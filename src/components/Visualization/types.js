/* eslint-disable import/prefer-default-export */
import PropTypes from 'prop-types';

const visualizationType = PropTypes.shape({
  type: PropTypes.string.isRequired,
  isVegaLite: PropTypes.bool,
  filterName: PropTypes.string,
  esQueryBody: PropTypes.object.isRequired,
  esFilterQuery: PropTypes.object,
  responseDataPath: PropTypes.string.isRequired,
  vegaSpec: PropTypes.object.isRequired,
});

export { visualizationType };

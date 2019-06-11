import PropTypes from 'prop-types';

const OpenedProject = PropTypes.shape({
  id: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  description: PropTypes.string,
  index_tweets: PropTypes.string.isRequired,
  visualizations: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      specUUID: PropTypes.string.isRequired,
    }),
  ),
  layouts: PropTypes.object.isRequired,
});

// eslint-disable-next-line import/prefer-default-export
export { OpenedProject };

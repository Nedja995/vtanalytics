
import React from 'react';
import PropTypes from 'prop-types';
import { visualizationType } from '../Visualization';
import styles from './styles.css';

const Button = (props) => {
  const {
    // key,
    vis,
  } = props;
  return (
    <button
      type="button"
      className="navbar-item has-margin-5"
      {...props}
    >
      {vis.type}
    </button>
  );
};
Button.defaultProps = {
};
Button.propTypes = {
  vis: visualizationType.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  onClick: PropTypes.func.isRequired,
};
export default Button;

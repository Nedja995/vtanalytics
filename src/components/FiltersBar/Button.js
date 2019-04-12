
import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles.css';

const Button = (props) => {
  const {
    // key,
    name,
    value,
    onRemove,
  } = props;

  return (
    <div className={`${styles.button}`}>
      <b>{name}</b>
      {':  '}
      {value}
      {' '}
      <button
        type="button"
        onClick={() => onRemove(name, value)}
      >
        X
      </button>
    </div>
  );
};
Button.propTypes = {
  name: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  onRemove: PropTypes.func.isRequired,
};
export default Button;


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
      {(name === 'daterange')
        ? `${new Date(value[0]).toDateString()} - ${new Date(value[1]).toDateString()}`
        : value}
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
Button.defaultProps = {
};
Button.propTypes = {
  name: PropTypes.string.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  value: PropTypes.any.isRequired,
  onRemove: PropTypes.func.isRequired,
};
export default Button;

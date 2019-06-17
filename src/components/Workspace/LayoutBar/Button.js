
import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles.css';

const emptyFunction = () => {};

const Button = (props) => {
  const {
    // key,
    label,
    onPress,
  } = props;

  return (
    <div className={`${styles.button}`}>
      <a
        className="button"
        onClick={onPress}
        onKeyDown={emptyFunction}
      >
        {label}
      </a>
    </div>
  );
};
Button.defaultProps = {
};
Button.propTypes = {
  label: PropTypes.string.isRequired,
  // eslint-disable-next-line react/forbid-prop-types
  onPress: PropTypes.func.isRequired,
};
export default Button;

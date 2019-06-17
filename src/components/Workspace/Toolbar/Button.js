
import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles.css';

const emptyFunction = () => {};

const button = (title, icon, onPress, onlyIcon) => (
  <button
    type="button"
    className="button navbar-item"
    title={title || ''}
    onClick={onPress}
  >
    {icon && (<i className={`fas ${icon} has-margin-10`} />)}
    {(title && !onlyIcon) && title}
  </button>
);

const link = (title, icon, onPress, onlyIcon) => (
  <div className={`${styles.button}`}>
    <a
      className="navbar-item has-margin-5"
      onClick={onPress}
      onKeyDown={emptyFunction}
    >
      {icon && (<i className={`fas ${icon} has-margin-right-15`} />)}
      {(title && !onlyIcon) && title}
    </a>
  </div>
);

const Button = (props) => {
  const {
    // key,
    title,
    icon,
    onPress,
    onlyIcon,
    isLink,
  } = props;
  if (isLink) {
    return link(title, icon, onPress, onlyIcon);
  }
  return button(title, icon, onPress, onlyIcon);
};
Button.defaultProps = {
  title: undefined,
  icon: undefined,
  onlyIcon: false,
  onPress: () => {},
  isLink: false,
};
Button.propTypes = {
  title: PropTypes.string,
  icon: PropTypes.string,
  onlyIcon: PropTypes.bool,
  isLink: PropTypes.bool,
  // eslint-disable-next-line react/forbid-prop-types
  onPress: PropTypes.func,
};
export default Button;

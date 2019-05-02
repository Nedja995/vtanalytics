import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles.css';
import Button from './Button';

const LayoutBar = ({
  onSaveToServer,
  onLoadDefault,
}) => (
  <div
    className={`${styles.row}`}
  >
    <b>Layout</b>
    <Button
      label="Save to server"
      onPress={onSaveToServer}
    />
    {(onLoadDefault !== undefined) ? (
      <Button
        label="Load default"
        onPress={onLoadDefault}
      />
    ) : undefined }

  </div>
);
LayoutBar.defaultProps = {
  onSaveToServer: () => {},
  onLoadDefault: undefined,
};
LayoutBar.propTypes = {
  onSaveToServer: PropTypes.func,
  onLoadDefault: PropTypes.func,
};
export default LayoutBar;

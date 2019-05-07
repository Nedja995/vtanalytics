import React from 'react';
import PropTypes from 'prop-types';
import styles from './styles.css';
import Button from './Button';

const LayoutBar = ({
  onSaveToServer,
  onLoadDefault,
  onSaveToLocal,
  onLoadLocal,
  onLoadServer,
  onOpenAddVisual,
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
    {(onLoadServer !== undefined) ? (
      <Button
        label="Load server"
        onPress={onLoadServer}
      />
    ) : undefined }
    {(onLoadLocal !== undefined) ? (
      <Button
        label="Load local"
        onPress={onLoadLocal}
      />
    ) : undefined }
    {(onSaveToLocal !== undefined) ? (
      <Button
        label="Save to local"
        onPress={onSaveToLocal}
      />
    ) : undefined }
    {(onOpenAddVisual !== undefined) ? (
      <Button
        label="Add new chart"
        onPress={onOpenAddVisual}
      />
    ) : undefined }


  </div>
);
LayoutBar.defaultProps = {
  onSaveToServer: () => {},
  onSaveToLocal: undefined,
  onLoadDefault: undefined,
  onLoadLocal: undefined,
  onLoadServer: undefined,
  onOpenAddVisual: undefined,
};
LayoutBar.propTypes = {
  onSaveToServer: PropTypes.func,
  onSaveToLocal: PropTypes.func,
  onLoadDefault: PropTypes.func,
  onLoadServer: PropTypes.func,
  onLoadLocal: PropTypes.func,
  onOpenAddVisual: PropTypes.func,
};
export default LayoutBar;

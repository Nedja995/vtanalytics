import React from 'react';
import styles from './styles.css';

export default ({
  isDsTypeExist,
  updateIsDsTypeExist,
  isDsTypeEmpty,
  updateIsDsTypeEmpty,
  isDsTypeCreate,
  updateIsDsTypeCreate,
}) => (
  <div className="step-content has-text-centered">
    <div className="field is-horizontal">
      <div className="field-label is-normal">
        <label className="label">Type</label>
      </div>
      <div className="field-body">
        <div className="field">
          <div className="control">
            <label className={`radio ${styles.rows} has-text-centered has-margin-15`}>
              <input
                type="radio"
                name="rsvp2"
                title="Make custom visualizations."
                className={`${styles.typesRadio} row is-full`}
                checked={isDsTypeExist}
                onChange={updateIsDsTypeExist}
              />
              <div className="row is-full">
              Exist
              </div>
            </label>
            <label className={`radio ${styles.rows} has-text-centered has-margin-15`}>
              <input
                type="radio"
                name="rsvp2"
                title="Make custom visualizations."
                className={`${styles.typesRadio} row is-full`}
                checked={isDsTypeEmpty}
                onChange={updateIsDsTypeEmpty}
              />
              <div className="row is-full">
              Empty
              </div>
            </label>
            <label className={`radio ${styles.rows} has-text-centered has-margin-15`}>
              <input
                type="radio"
                name="rsvp2"
                title="Make custom visualizations."
                className={`${styles.typesRadio} row is-full`}
                checked={isDsTypeCreate}
                onChange={updateIsDsTypeCreate}
              />
              <div className="row is-full">
              Create
              </div>
            </label>
          </div>
        </div>
      </div>
    </div>
  </div>
);

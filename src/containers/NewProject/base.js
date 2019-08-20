import React from 'react';
import styles from './styles.css';
// import bulmaSteps from 'bulma-steps/dist/js/bulma-steps';

export default ({
  name,
  nameError,
  updateName,
  description,
  descriptionError,
  updateDescription,
  type,
  typeError,
  updateType,
  isTypeCustom,
  isTypeTwitterKeyword,
  isTypeTwitterUser,
  updateIsTypeCustom,
  updateIsTypeTwitterKeyword,
  updateIsTypeTwitterUser,
}) => (
  <div className="step-content has-text-centered is-active is-centered">
    <div className="field is-horizontal">
      <div className="field-label is-normal">
        <label className="label">Name</label>
      </div>
      <div className="field-body">
        <div className="field">
          <div className="control">
            <input
              className={`input ${nameError.length > 0 && 'is-danger'}`}
              name="name"
              id="name"
              type="text"
              placeholder="Name"
              // autoFocus
              data-validate="require"
              value={name}
              onChange={updateName}
            />
          </div>
          {nameError && (<p className="help is-danger">{nameError}</p>)}
        </div>
      </div>
    </div>
    <div className="field is-horizontal">
      <div className="field-label is-normal">
        <label className="label">Description</label>
      </div>
      <div className="field-body">
        <div className="field">
          <div className="control">
            {/* <input
              className={`input ${descriptionError.length > 0 && 'is-danger'}`}
              name="description"
              id="description"
              type="text"
              placeholder="Description"
              autoFocus
              data-validate="require"
              value={description}
              onChange={updateDescription}
            /> */}
            <textarea
              className={`textarea ${descriptionError.length > 0 && 'is-danger'}`}
              name="description"
              id="description"
              placeholder="e.g. Description"
              value={description}
              onChange={updateDescription}
            />
          </div>
          {descriptionError && (<p className="help is-danger">{descriptionError}</p>)}
        </div>
      </div>
    </div>
    {/* <div className="field is-horizontal">
      <div className="field-label is-normal">
        <label className="label">Type</label>
      </div>
      <div className="field-body">
        <div className="field">
          <div className="control">
            <label className={`radio ${styles.rows} has-text-centered has-margin-15`}>
              <input
                type="radio"
                name="rsvp"
                title="Make custom visualizations."
                className={`${styles.typesRadio} row is-full`}
                checked={isTypeCustom}
                onChange={updateIsTypeCustom}
              />
              <div className="row is-full">
              Custom
              </div>
            </label>
            <label className={`radio ${styles.rows} has-text-centered has-margin-15`}>
              <input
                type="radio"
                name="rsvp"
                title="Scrap and analyze twitter keyword, hashtags or custom query."
                className={`${styles.typesRadio} row is-full`}
                checked={isTypeTwitterKeyword}
                onChange={updateIsTypeTwitterKeyword}
              />
              <div className="row is-full">
              Twitter keyword
              </div>
            </label>
            <label className={`radio ${styles.rows} has-text-centered has-margin-15`}>
              <input
                type="radio"
                name="rsvp"
                title="Scrap Twitter User eg. CNN, Sputnik and analyze titles."
                className={`${styles.typesRadio} row is-full`}
                checked={isTypeTwitterUser}
                onChange={updateIsTypeTwitterUser}
              />
              <div className="row is-full">
              Twitter user
              </div>
            </label>
          </div>
          {typeError && (<p className="help is-danger">{typeError}</p>)}
        </div>
      </div>
    </div> */}
  </div>
);

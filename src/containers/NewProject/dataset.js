import React from 'react';
import styles from './styles.css';

const ElasticsearchIndex = (value, error) => (
  <div className="field is-horizontal">
    <div className="field-label is-normal">
      <label className="label">Elasticsearch Index</label>
    </div>
    <div className="field-body">
      <div className="field">
        <div className="control">
          <input
            defaultValue={value}
            id="elasticsearchIndex"
            name="elasticsearchIndex"
            className={`input ${error === 'error' ? 'is-danger' : ''}`}
            type="text"
            placeholder="Elasticsearch Index"
          />
        </div>
        {error && (<p className="help is-danger">{error}</p>)}
      </div>
    </div>
  </div>
);

const Dates = (
  since,
  until,
  updateSince,
  updateUntil,
  error,
) => (
  <div>
    <div className="field is-horizontal">
      <div className="field-label is-normal">
        <label className="label">Since</label>
      </div>
      <div className="field-body">
        <div className="field">
          <div className="control">
            <input
              defaultValue={since}
              id="since"
              name="since"
              className={`input ${error === 'error' ? 'is-danger' : ''}`}
              type="text"
              placeholder="Since date"
              onChange={updateSince}
            />
          </div>
          {error && (<p className="help is-danger">{error}</p>)}
        </div>
      </div>
    </div>
    <div className="field is-horizontal">
      <div className="field-label is-normal">
        <label className="label">Until</label>
      </div>
      <div className="field-body">
        <div className="field">
          <div className="control">
            <input
              defaultValue={until}
              id="until"
              name="until"
              className={`input ${error === 'error' ? 'is-danger' : ''}`}
              type="text"
              placeholder="Until date"
              onChange={updateUntil}
            />
          </div>
          {error && (<p className="help is-danger">{error}</p>)}
        </div>
      </div>
    </div>
  </div>
);

const TwitterUser = (value, updateValue, error) => (
  <div className="field is-horizontal">
    <div className="field-label is-normal">
      <label className="label">Twitter User handle</label>
    </div>
    <div className="field-body">
      <div className="field">
        <div className="control">
          <input
            defaultValue={value}
            id="twitterHandle"
            name="twitterHandle"
            className={`input ${error === 'error' ? 'is-danger' : ''}`}
            type="text"
            placeholder="Twitter user handle"
            onChange={updateValue}
          />
        </div>
        {error && (<p className="help is-danger">{error}</p>)}
      </div>
    </div>
  </div>
);

const TwitterKeyword = (value, updateValue, error) => (
  <div className="field is-horizontal">
    <div className="field-label is-normal">
      <label className="label">Keyword or query</label>
    </div>
    <div className="field-body">
      <div className="field">
        <div className="control">
          <input
            defaultValue={value}
            id="twitterKeyword"
            name="twitterKeyword"
            className={`input ${error === 'error' ? 'is-danger' : ''}`}
            type="text"
            placeholder="Twitter user handle"
            onChange={updateValue}
          />
        </div>
        {error && (<p className="help is-danger">{error}</p>)}
      </div>
    </div>
  </div>
);

const ChooseDatasetType = (
  isTypeCustom,
  updateIsTypeCustom,
  isTypeTwitterKeyword,
  updateIsTypeTwitterKeyword,
  isTypeTwitterUser,
  updateIsTypeTwitterUser,
  typeError,
) => (
  <div className="field is-horizontal">
    <div className="field-label is-normal">
      <label className="label">Type</label>
    </div>
    <div className="field-body">
      <div className="field is-horizontal">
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
          Empty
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
  </div>
);

export default ({
  name,
  query,
  queryError,
  updateQuery,
  type,
  typeError,
  updateType,
  isTypeCustom,
  isTypeTwitterKeyword,
  isTypeTwitterUser,
  updateIsTypeCustom,
  updateIsTypeTwitterKeyword,
  updateIsTypeTwitterUser,
  since,
  until,
  updateSince,
  updateUntil,
}) => (
  <div className="step-content has-text-centered">
    { ChooseDatasetType(
      isTypeCustom, updateIsTypeCustom,
      isTypeTwitterKeyword, updateIsTypeTwitterKeyword,
      isTypeTwitterUser, updateIsTypeTwitterUser, typeError,
    ) }
    { (isTypeTwitterUser
      || isTypeTwitterKeyword
    ) && (ElasticsearchIndex(`tweets_${name}`)
    && Dates(
      since,
      until,
      updateSince,
      updateUntil,
    )) }
    { isTypeTwitterUser && TwitterUser(query, updateQuery, queryError) }
    { isTypeTwitterKeyword && TwitterKeyword(query, updateQuery, queryError) }
  </div>
);

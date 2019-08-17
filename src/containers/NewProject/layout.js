import React from 'react';

export default () => (
  <div className="step-content has-text-centered">
    <div className="field is-horizontal">
      <div className="field-label is-normal">
        <label className="label">Facebook account</label>
      </div>
      <div className="field-body">
        <div className="field">
          <div className="control">
            <input
              className="input"
              name="facebook"
              id="facebook"
              type="text"
              placeholder="Facebook account url"
              autoFocus
              data-validate="require"
            />
          </div>
        </div>
      </div>
    </div>
    <div className="field is-horizontal">
      <div className="field-label is-normal">
        <label className="label">Twitter account</label>
      </div>
      <div className="field-body">
        <div className="field">
          <div className="control">
            <input
              className="input"
              name="twitter"
              id="twitter"
              type="text"
              placeholder="Twitter account url"
              autoFocus
              data-validate="require"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
);

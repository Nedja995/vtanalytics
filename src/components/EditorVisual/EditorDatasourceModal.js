/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/prefer-stateless-function */

import React, { Component } from 'react';
import PropTypes from 'prop-types';

import { connect } from 'react-redux';
import _ from 'lodash';
import {
  openEditorDatasourceModal,
  closeEditorDatasourceModal,
  editorEnableElasticsearch,
  editorDisableElasticsearch,
  setEditorElasticsearchIndex,
  setEditorElasticsearchUrl,
  setEditorElasticsearchData,
} from '../../redux/actions/editor-visual';
import {
  selectEditorVisualIsActiveDatasourceModal,
  selectEditorVisualEsIndex,
  selectEditorVisualElasticsearch,
  selectEditorEnableElasticsearch,
} from '../../redux/reducers/editor-visual';

const emptyFunction = () => { };

export default @connect((state) => {
  const props = {
    isActive: selectEditorVisualIsActiveDatasourceModal(state),
    enableElasticsearch: selectEditorEnableElasticsearch(state),
    elasticsearchIndex: selectEditorVisualEsIndex(state),
    elasticsearchUrl: selectEditorVisualElasticsearch(state),
  };
  // console.log(props);
  return props;
})
class EditorDatasourceModal extends Component {
  static defaultProps = {
    dispatch: () => { },
    isActive: false,
    enableElasticsearch: false,
    elasticsearchUrl: '',
    elasticsearchIndex: '',
  };

  static propTypes = {
    dispatch: PropTypes.func,
    isActive: PropTypes.bool,
    elasticsearchUrl: PropTypes.string,
    elasticsearchIndex: PropTypes.string,
    enableElasticsearch: PropTypes.bool,
  };

  constructor(props) {
    super(props);
    // console.log(props.layouts);
    this.state = {
      error: '',
      errorMsg: '',
    };
  }

  onClose = () => {
    const { dispatch } = this.props;
    dispatch(closeEditorDatasourceModal());
  }

  onChangeElasticsearchEnabled = (e) => {
    const { dispatch, enableElasticsearch } = this.props;
    // this.closeMenuBar();
    if (!enableElasticsearch) {
      dispatch(editorEnableElasticsearch());
    } else {
      dispatch(editorDisableElasticsearch());
    }
  }

  saveElasticsearchSource = (event) => {
    const { dispatch } = this.props;
    if (event && event.preventDefault) event.preventDefault();
    console.log('saveElasticsearchSource');
    const form = new FormData(event.target);
    const elasticsearchUrl = form.get('elasticsearchUrl');
    const elasticsearchIndex = form.get('elasticsearchIndex');
    console.log(elasticsearchUrl);
    console.log(elasticsearchIndex);
    dispatch(setEditorElasticsearchData(elasticsearchUrl, elasticsearchIndex));
    event.preventDefault();
  }


  onChangeElasticsearchUrl = (e) => {
    console.log('change url');
    console.log(e);
  }

  onChangeElasticsearchIndex = (e) => {
    console.log('change index');
    console.log(e);
  }

  render() {
    const {
      isActive,
      enableElasticsearch,
      elasticsearchIndex,
      elasticsearchUrl,
    } = this.props;
    const {
      error,
      errorMsg,
      //  layouts,
    } = this.state;
    return (
      <div className={isActive ? 'modal is-active' : 'modal'}>
        <div
          className="modal-background"
          role="button"
          tabIndex="0"
          onClick={this.onClose}
          onKeyUp={emptyFunction}
        />
        <div className="modal-content">

          <div className="box">
            <h1 className="title">Elasticsearch</h1>
            <div className="has-margin-10">
              <div className="field">
                <input
                  className="switch"
                  id="chk3"
                  type="checkbox"
                  name="chk3"
                  checked={enableElasticsearch}
                  onChange={this.onChangeElasticsearchEnabled}
                />
                <label htmlFor="chk3">Enabled</label>
              </div>
            </div>
            <form onSubmit={this.saveElasticsearchSource}>
              <div className="field">
                <label className="label" htmlFor="elasticsearchUrl">
                    URL
                  <div className="control">
                    <input
                      defaultValue="https://search-vedashboard-fm3cqg32fhgoacerc4hw4sxjeu.eu-central-1.es.amazonaws.com"
                      id="elasticsearchUrl"
                      name="elasticsearchUrl"
                      className={`input ${error === 'elasticsearchUrl' ? 'is-danger' : ''}`}
                      type="text"
                      placeholder="Enable Source Elasticsearch"
                      disabled={!enableElasticsearch}
                      // value={elasticsearchUrl}
                    />
                  </div>
                  {error && (<p className="help is-danger">{error}</p>)}
                </label>
              </div>
              <div className="field">
                <label className="label" htmlFor="elasticsearchIndex">
                  Index
                  <div className="control">
                    <input
                      defaultValue="tweets_webapp"
                      id="elasticsearchIndex"
                      name="elasticsearchIndex"
                      className={`input ${error === 'elasticsearchIndex' ? 'is-danger' : ''}`}
                      type="text"
                      placeholder="Elasticsearch Index"
                      disabled={!enableElasticsearch}
                      // value={elasticsearchIndex}
                    />
                  </div>
                  {error && (<p className="help is-danger">{error}</p>)}
                </label>
              </div>
              <div className="field is-grouped">
                <div className="control">
                  <button type="submit" className="button is-link">Set Source</button>
                </div>
              </div>
              {
                  error !== '' && (
                    <p className="help is-danger">
                      {error}
                    </p>
                  )
                }
            </form>

          </div>
        </div>
        <button
          type="button"
          className="modal-close is-large"
          aria-label="close"
          onClick={this.onClose}
        />
      </div>

    );
  }
}

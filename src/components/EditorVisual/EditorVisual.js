import React, { Component } from 'react';
import PropTypes from 'prop-types';
import JSONEditor from 'jsoneditor';
import uuidv4 from 'uuid/v4';

import { connect } from 'react-redux';
import GuestLayout from '../guest-layout';
import 'jsoneditor/dist/jsoneditor.css';
import Visualization from '../Visualization';
import TemplateVisualization from './defaultSchema';
import EditorBar from './EditorBar';
import SaveConfirmDialog from './SaveConfirmModal';
import {
  saveVisualization,
} from '../../actions/metaData';
import {
  invalidateEditorVisualizationData,
  openEditorSaveModal,
  closeEditorSaveModal,
} from '../../actions/editorVisual';
import { visualizationType } from '../../types/VisualizationSpec';
import {
  selectEditorVisualJson,
  selectEditorVisualIsActiveSaveModal,
} from '../../selectors';

import './styles.css';

const maxHeightStyle = () => ({ height: '100vh' });

export default @connect(state => ({
  json: selectEditorVisualJson(state),
  isActiveSaveModal: selectEditorVisualIsActiveSaveModal(state),
}))
class EditorVisual extends Component {
  static propTypes = {
    json: visualizationType,
    isActiveSaveModal: PropTypes.bool,
    dispatch: PropTypes.func,
  };

  static defaultProps = {
    dispatch: () => { },
    isActiveSaveModal: false,
    json: TemplateVisualization,
  }

  // eslint-disable-next-line no-useless-constructor
  constructor(props) {
    super(props);
  }

  componentDidMount() {
    const { json, dispatch } = this.props;
    const options = {
      mode: 'code',
      //   onChangeJSON: this.onChangeJSON,
      onChangeText: this.onChangeText,
    };

    this.jsoneditor = new JSONEditor(this.editorContainer, options);

    this.jsoneditor.set(json);
    dispatch(invalidateEditorVisualizationData(json));
  }

  componentWillUnmount() {
    // if (this.jsoneditor) {
    //   this.jsoneditor.destroy();
    // }
  }

  repairJSON = () => {
    this.editorContainer.repair();
    this.editorContainer.onChange();
  };

  onChangeText = (text) => {
    const { dispatch } = this.props;
    // console.log('change2');
    const json = JSON.parse(text);
    // console.log(json);
    dispatch(invalidateEditorVisualizationData(json));
  };

  onOpenSaveModal = () => {
    const { dispatch } = this.props;
    dispatch(openEditorSaveModal());
  }

  onCloseSaveModal = () => {
    const { dispatch } = this.props;
    dispatch(closeEditorSaveModal());
    // this.setState({ isActiveSaveModal: false });
  }

  onConfirmSave = ({ category }) => {
    const { dispatch, json } = this.props;
    dispatch(saveVisualization(json));
  }

  setEditorRef = (ref) => {
    this.editorContainer = ref;
  }

  render() {
    const {
      json,
      isActiveSaveModal,
      history,
    } = this.props;
    // console.log(json);

    return (
      <GuestLayout history={history}>
        <EditorBar
          onSave={this.onOpenSaveModal}
        />
        <SaveConfirmDialog
          isActive={isActiveSaveModal}
          onClose={this.onCloseSaveModal}
          onConfirm={this.onConfirmSave}
        />

        <div
          className="columns"
        >
          <div
            style={maxHeightStyle}
            className="column jsoneditor-react-container"
            ref={this.setEditorRef}
          />
          <div className="column" style={maxHeightStyle}>
            {json && (
              <Visualization
                editorMode
                id={1000}
                esindex="tweets_1od5"
                title={json.type || 'title'}
                visSpec={json}
              />
            )}
            {/*
              <Visualization
                title={json.name || json.type || 'no name'}
                visSpec={json}
                index="tweets_1od5"
              />
            )} */}
          </div>
        </div>
      </GuestLayout>
    );
  }
}

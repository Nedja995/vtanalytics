import React, { Component } from 'react';
import PropTypes from 'prop-types';
import JSONEditor from 'jsoneditor';
import { connect } from 'react-redux';
import uuidv4 from 'uuid/v4';

import GuestLayout from '../guest-layout';
import 'jsoneditor/dist/jsoneditor.css';
import Visualization from '../Visualization';
import TemplateVisualization from './defaultSchema';
import EditorBar from './EditorBar';
import SaveConfirmDialog from './SaveConfirmModal';
import EditorDatasourceModal from './EditorDatasourceModal';

import {
  invalidateEditorVisualizationData,
  openEditorSaveModal,
  closeEditorSaveModal,
  openEditorDatasourceModal,
  closeEditorDatasourceModal,
} from '../../redux/actions/editor-visual';
import { visualizationType } from '../../types/VisualizationSpec';
import {
  selectEditorVisualJson,
  selectEditorVisualIsActiveSaveModal,
  selectEditorVisualIsActiveDatasourceModal,
} from '../../redux/reducers/editor-visual';
import { saveVisualization } from '../../redux/actions/visualizations';

import './styles.css';

export default @connect(state => ({
  json: selectEditorVisualJson(state),
  isActiveSaveModal: selectEditorVisualIsActiveSaveModal(state),
  isActiveConfigureElasticsearch: selectEditorVisualIsActiveDatasourceModal(state),
}))
class EditorVisual extends Component {
  static propTypes = {
    json: visualizationType,
    isActiveSaveModal: PropTypes.bool,
    isActiveConfigureElasticsearch: PropTypes.bool,
    dispatch: PropTypes.func,
  };

  static defaultProps = {
    dispatch: () => { },
    isActiveSaveModal: false,
    isActiveConfigureElasticsearch: false,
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

  onOpenDatasourceModal = () => {
    const { dispatch } = this.props;
    dispatch(openEditorDatasourceModal());
  }

  onCloseDatasourceModal = () => {
    const { dispatch } = this.props;
    dispatch(closeEditorDatasourceModal());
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
      isActiveConfigureElasticsearch,
      history,
    } = this.props;
    // console.log(json);

    return (
      <GuestLayout history={history}>
        <EditorBar
          onSave={this.onOpenSaveModal}
          onOpenDatasourceModal={this.onOpenDatasourceModal}
        />
        <SaveConfirmDialog
          isActive={isActiveSaveModal}
          onClose={this.onCloseSaveModal}
          onConfirm={this.onConfirmSave}
        />
        <EditorDatasourceModal />
        <div
          className="columns"
        >
          <div
            style={{ height: '100vh', width: '300px' }}
            className="column jsoneditor-react-container"
            ref={this.setEditorRef}
          />
          <div className="column" style={{ height: '100vh', width: '300px' }}>
            asdas
            {json && (
              <Visualization
                editorMode
                id="noid"
                esIndex="tweets_1od5"
                specification={json}
              />
            )}
            {/* <Visualization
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

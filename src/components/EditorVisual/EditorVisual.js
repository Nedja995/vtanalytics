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

import './styles.css';

export default @connect()
class EditorVisual extends Component {
  constructor(props) {
    super(props);
    this.state = {
      json: TemplateVisualization,
      isActiveSaveModal: false,
    };
  }

  componentDidMount() {
    const { json } = this.state;
    const options = {
      mode: 'code',
      //   onChangeJSON: this.onChangeJSON,
      onChangeText: this.onChangeText,
    };

    this.jsoneditor = new JSONEditor(this.container, options);
    this.jsoneditor.set(json);
  }

  componentWillUnmount() {
    // if (this.jsoneditor) {
    //   this.jsoneditor.destroy();
    // }
  }

  onChangeText = (text) => {
    // console.log('change2');
    const json = JSON.parse(text);
    // console.log(json);
    this.setState({ json });
  };

  onOpenSaveModal = () => {
    this.setState({ isActiveSaveModal: true });
  }

  onCloseSaveModal = () => {
    this.setState({ isActiveSaveModal: false });
  }

  onConfirmSave = ({ category }) => {
    // const { firebase } = this.props;
    const { json } = this.state;
    const { dispatch } = this.props;
    dispatch(saveVisualization(json));
    // let jsonText = JSON.stringify(json);
    // jsonText = jsonText.replace('$schema', 'schema');
    // json = JSON.parse(jsonText);
    // const uuid = uuidv4();
    // firebase.db.ref(`Visualizations/${category}/${uuid}`).set({
    //   ...json,
    // }, (error) => {
    //   if (error) {
    //     // The write failed...
    //     console.warn('failed SAVE NEW VISUALIZATION');
    //   } else {
    //     // Data saved successfully!
    //     console.log('success SAVE NEW VISUALIZATION');
    //     this.onCloseSaveModal();
    //   }
    // });
  }

  render() {
    const {
      json,
      isActiveSaveModal,
    } = this.state;
    // console.log(json);

    return (
      <GuestLayout>
        <SaveConfirmDialog
          isActive={isActiveSaveModal}
          onClose={this.onCloseSaveModal}
          onConfirm={this.onConfirmSave}
        />
        <EditorBar
          onSave={this.onOpenSaveModal}
        />
        <div
          className="columns"
        >
          <div
            style={{ height: '100vh' }}
            className="column jsoneditor-react-container"
            ref={(elem) => { this.container = elem; }}
          />
          <div className="column" style={{ height: '100vh' }}>
            {/* {(json) && (
               <Vizualization
               id={viz.id}
               esindex={project.index}
               title={spec.type || 'title'}
               visSpec={spec}
               filters={filters}
               addFilter={this.addFilter}
             />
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

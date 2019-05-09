import React, { Component } from 'react';
import PropTypes from 'prop-types';
import JSONEditor from 'jsoneditor';
import { withElasticSearch } from '../ElasticSearch';

import GuestLayout from '../guest-layout';
import 'jsoneditor/dist/jsoneditor.css';
import Visualization from '../Visualization';
import TemplateVisualization from './defaultSchema';
import EditorBar from './EditorBar';
import SaveConfirmDialog from './SaveConfirmModal';

import './styles.css';

class EditorVisual extends Component {
  constructor(props) {
    super(props);
    this.state = {
      json: TemplateVisualization,
      elasticsearch: undefined,
      isActiveSaveModal: false,
    };
  }

  componentDidMount() {
    // Connect to es
    const { elasticsearch } = this.props;
    elasticsearch.client.ping({
      requestTimeout: 30000,
    }, (error) => {
      if (error) {
        console.error(error);
      } else {
        // console.log('Connected to Elasticsearch');
        this.setState({ elasticsearch: elasticsearch.client });
      }
    });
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

  render() {
    const {
      json,
      elasticsearch,
      isActiveSaveModal,
    } = this.state;
    // console.log(json);

    return (
      <GuestLayout>
        <SaveConfirmDialog
          isActive={isActiveSaveModal}
          onClose={this.onCloseSaveModal}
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
            {(elasticsearch && json) && (
              <Visualization
                title={json.name || json.type || 'no name'}
                visSpec={json}
                elasticsearch={elasticsearch}
                index="tweets_1od5"
              />
            )}
          </div>
        </div>
      </GuestLayout>
    );
  }
}
EditorVisual.propTypes = {
  elasticsearch: PropTypes.object.isRequired,
};
export default withElasticSearch(EditorVisual);

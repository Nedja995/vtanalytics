import React from 'react';
import PropTypes from 'prop-types';
import { Redirect } from 'react-router-dom';
import { startScrapping } from '../../libs/data/scrapper';
import Steps from './Steps';
import styles from './styles.css';

const emptyFunction = () => { };

class StartProject extends React.Component {
  onLoginRedirectUrl = '/projects';

  constructor(props) {
    super(props);
    this.state = {
      error: '',
      errorMsg: '',
      redirect: false,
    };
  }

  componentDidMount() {

  }

  // eslint-disable-next-line class-methods-use-this
  async handleSubmit(e) {
    console.log(e);
    if (e && e.preventDefault) e.preventDefault();
    const loginData = new FormData(e.target);
    const name = loginData.get('name');
    const query = loginData.get('query');
    const since = loginData.get('since');
    const until = loginData.get('until');
    const esindex = `tweets_${name}`;
    // console.log(query);
    await startScrapping(name, query, since, until, process.env.ELASTICSEARCH_URL, esindex);
  }

  // "search": "#1od5miliona",
  // "since": "2019-3-1",
  // "until": "2019-4-14",
  // "elasticsearch": "localhost:9200",
  // "index_tweets": "tweets_1od52"

  render() {
    const {
      error,
      errorMsg,
      redirect,
    } = this.state;
    const {
      isActive,
      onClose,
    } = this.props;

    if (redirect) {
      return <Redirect to={this.onLoginRedirectUrl} />;
    }
    return (
      <div className={isActive ? 'modal is-active' : 'modal'}>
        <div
          className="modal-background"
          role="button"
          tabIndex="0"
          onClick={onClose}
          onKeyUp={emptyFunction}
        />

        <div className={`modal-content ${styles.container}`}>
          <h4 className="title">Create new project</h4>
          <Steps />
        </div>
        <button
          type="button"
          className="modal-close is-large"
          aria-label="close"
          onClick={onClose}
        />
      </div>
    );
  }
}
StartProject.defaultProps = {
  isActive: false,
  onClose: () => { },
};
StartProject.propTypes = {
  isActive: PropTypes.bool,
  onClose: PropTypes.func,
};
export default StartProject;

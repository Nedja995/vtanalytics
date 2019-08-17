import React from 'react';
import PropTypes from 'prop-types';
import bulmaSteps from 'bulma-steps/dist/js/bulma-steps';
import { connect } from 'react-redux';
import GuestLayout from '../../components/guest-layout';
import Base from './base';
import Dataset from './dataset';
import Layout from './layout';
import Finish from './finish';
import { startScrapping } from '../../libs/data/scrapper';
import { saveNewProject } from '../../redux/actions/projects';
import styles from './styles.css';
import LoadingSpinner from '../../components/LoadingSpinner';

import { selectProjectsIsSaving } from '../../redux/reducers/projects';

const emptyFunction = () => { };

// PROJECT TYPES
const TYPE_CUSTOM = 'TYPE_CUSTOM';
const TYPE_TWITTER_KEYWORD = 'TYPE_TWITTER_KEYWORD';
const TYPE_TWITTER_USER = 'TYPE_TWITTER_USER';

// DATABASE TYPES
const DS_TYPE_EMPTY = 'DB_TYPE_EMPTY';
const DS_TYPE_EXISTS = 'DB_TYPE_EXISTS';
// - elasticsearch_url
// - (default) index_name
const DS_TYPE_CREATE = 'DB_TYPE_CREATE';

export default @connect(state => ({
  isSaving: selectProjectsIsSaving(state),
}))
class extends React.PureComponent {
  static propTypes = {
    history: PropTypes.object,
    dispatch: PropTypes.func,
    isSaving: PropTypes.bool,
  };

  static defaultProps = {
    history: { push: () => { } },
    dispatch: () => {},
    isSaving: false,
  };

  onLoginRedirectUrl = '/projects';

  constructor(props) {
    super(props);
    this.state = {
      name: '',
      nameError: '',
      description: '',
      descriptionError: '',
      type: '',
      typeError: '',
      // expandTypes: false,
      isTypeCustom: false,
      isTypeTwitterKeyword: true,
      isTypeTwitterUser: false,
      isDsTypeEmpty: true,
      isDsTypeExists: false,
      isDsTypeCreate: false,
    };
  }

  componentDidMount() {
    this.steps = bulmaSteps.attach('.steps', {
      beforeNext: this.beforeNext,
      onShow: this.onStep,
    });
  }

  getProjectType = () => {
    const {
      isTypeCustom,
      isTypeTwitterKeyword,
      isTypeTwitterUser,
    } = this.state;
    if (isTypeCustom) {
      return TYPE_CUSTOM;
    }
    if (isTypeTwitterKeyword) {
      return TYPE_TWITTER_KEYWORD;
    }
    if (isTypeTwitterUser) {
      return TYPE_TWITTER_USER;
    }
  };

  getDatasetType = () => {
    const {
      isDsTypeEmpty,
      isDsTypeExists,
      isDsTypeCreate,
    } = this.state;
    if (isDsTypeEmpty) {
      return DS_TYPE_EMPTY;
    }
    if (isDsTypeExists) {
      return DS_TYPE_EXISTS;
    }
    if (isDsTypeCreate) {
      return DS_TYPE_CREATE;
    }
  };

  onStep = (e) => {
    // console.log('step');
    // console.log(e);
  };

  beforeNext = (e) => {
    // console.log('next');
    // console.log(e);
    const {
      name,
      description,
    } = this.state;
    const defaultErrors = {
      nameError: '',
      descriptionError: '',
    };

    let errors = { };
    if (name.length <= 5 || name.length > 30) {
      errors = {
        ...errors,
        nameError: 'Name length must be between 5 and 30 characters',
      };
    }
    if (description.length <= 10 || description.length > 150) {
      errors = {
        ...errors,
        descriptionError: 'Description length must be between 10 and 150 characters',
      };
    }
    if (Object.keys(errors).length > 0) {
      this.setState({ ...defaultErrors, ...errors });
      return ['error'];
    }
    this.setState({
      nameError: '',
      descriptionError: '',
      typeError: '',
    });
  };

  onFinish = () => {
    const { dispatch } = this.props;
    const {
      name,
      description,
    } = this.state;
    const type = this.getProjectType();
    const datasetType = this.getDatasetType();
    console.log(`Make new Project. Project: ${type}, dataset: ${datasetType}.`);
    if (datasetType === DS_TYPE_EMPTY) {
      // CREATE ONLY IN FIREBASE (or local)
      dispatch(saveNewProject({
        name,
        description,
      }));
    } else if (type === TYPE_TWITTER_KEYWORD
              || type === TYPE_TWITTER_USER) {
      // QUERY SCRAPER SERVER TO CREATE PROJECT AND PROCESSES
      //   await startScrapping(name, query, since, until, process.env.ELASTICSEARCH_URL, esindex);

    }
  };

  updateName = (e) => {
    this.setState({ name: e.target.value });
  };

  updateDescription = (e) => {
    this.setState({ description: e.target.value });
  };

  updateType = (e) => {
    this.setState({ type: e.target.value });
  };

  toggleExpandTypes = () => {
    const { expandTypes } = this.state;
    this.setState({ expandTypes: !expandTypes });
  };

  updateIsTypeCustom = (e) => {
    if (e.target.value === 'on') {
      this.setState({
        isTypeCustom: true,
        isTypeTwitterKeyword: false,
        isTypeTwitterUser: false,
      });
    } else {
      this.setState({ isTypeCustom: false });
    }
  };

  updateIsTypeTwitterKeyword= (e) => {
    if (e.target.value === 'on') {
      this.setState({
        isTypeTwitterKeyword: true,
        isTypeCustom: false,
        isTypeTwitterUser: false,
      });
    } else {
      this.setState({ isTypeTwitterKeyword: false });
    }
  };

  updateIsTypeTwitterUser = (e) => {
    if (e.target.value === 'on') {
      this.setState({
        isTypeTwitterUser: true,
        isTypeCustom: false,
        isTypeTwitterKeyword: false,
      });
    } else {
      this.setState({ isTypeTwitterUser: false });
    }
  };

  updateIsDsTypeEmpty = (e) => {
    if (e.target.value === 'on') {
      this.setState({
        isDsTypeEmpty: true,
        isDsTypeCreate: false,
        isDsTypeExists: false,
      });
    } else {
      this.setState({ isDsTypeEmpty: false });
    }
  };

  updateIsDsTypeExists = (e) => {
    if (e.target.value === 'on') {
      this.setState({
        isDsTypeExists: true,
        isDsTypeCreate: false,
        isDsTypeEmpty: false,
      });
    } else {
      this.setState({ isDsTypeExists: false });
    }
  };

  updateIsDsTypeCreate = (e) => {
    if (e.target.value === 'on') {
      this.setState({
        isDsTypeExists: false,
        isDsTypeCreate: true,
        isDsTypeEmpty: false,
      });
    } else {
      this.setState({ isDsTypeCreate: false });
    }
  };

  render() {
    const { history } = this.props;
    const {
      name,
      nameError,
      description,
      descriptionError,
      type,
      typeError,
      isTypeCustom,
      isTypeTwitterKeyword,
      isTypeTwitterUser,
      isDsTypeEmpty,
      isDsTypeExists,
      isDsTypeCreate,
      isSaving,
    } = this.state;
    // console.log(name);
    return (
      <GuestLayout history={history}>
        <div className="container">
          {isSaving && (<LoadingSpinner />)}
          <div
            className="steps"
            id="stepsDemo"
          >
            <div className="step-item is-active is-success">
              <div className="step-marker">1</div>
              <div className="step-details">
                <p className="step-title">Base</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-marker">2</div>
              <div className="step-details">
                <p className="step-title">Dataset</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-marker">3</div>
              <div className="step-details">
                <p className="step-title">Layout & Visualizations</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-marker">4</div>
              <div className="step-details">
                <p className="step-title">Finish</p>
              </div>
            </div>
            <div className="steps-content">
              <Base
                name={name}
                nameError={nameError}
                updateName={this.updateName}
                description={description}
                updateDescription={this.updateDescription}
                descriptionError={descriptionError}
                type={type}
                updateType={this.updateType}
                typeError={typeError}
                isTypeCustom={isTypeCustom}
                isTypeTwitterKeyword={isTypeTwitterKeyword}
                isTypeTwitterUser={isTypeTwitterUser}
                updateIsTypeCustom={this.updateIsTypeCustom}
                updateIsTypeTwitterKeyword={this.updateIsTypeTwitterKeyword}
                updateIsTypeTwitterUser={this.updateIsTypeTwitterUser}
              />
              <Dataset
                isDsTypeEmpty={isDsTypeEmpty}
                isDsTypeExist={isDsTypeExists}
                isDsTypeCreate={isDsTypeCreate}
                updateIsDsTypeEmpty={this.updateIsDsTypeEmpty}
                updateIsDsTypeCreate={this.updateIsDsTypeCreate}
                updateIsDsTypeExist={this.updateIsDsTypeExists}
              />
              <Layout />
              <Finish onFinish={this.onFinish} />
            </div>
            <div className="steps-actions">
              <div className="steps-action">
                <a
                  href="#"
                  data-nav="previous"
                  className="button is-light"
                >
                  Previous

                </a>
              </div>
              <div className="steps-action">
                <a
                  href="#"
                  data-nav="next"
                  className="button is-light"
                >
                  Next

                </a>
              </div>
            </div>
          </div>
        </div>
      </GuestLayout>
    );
  }
}

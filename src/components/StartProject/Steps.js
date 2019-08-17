import React from 'react';
// import PropTypes from 'prop-types';
import bulmaSteps from 'bulma-steps/dist/js/bulma-steps';
import styles from './styles.css';

// bulmaSteps.attach()


export default class CreateProjectSteps extends React.PureComponent {
  static defaultProps = {
  };

  static propTypes = {
  };

  constructor(props) {
    super(props);
    this.state = {
      name: '',
      nameError: '',
      description: '',
      descriptionError: '',
      type: '',
      typeError: '',
      expandTypes: false,
    };

    // bulmaSteps.beforeNext = this.onStepNext;
  }

  componentDidMount() {
    this.steps = bulmaSteps.attach('.steps', {
      beforeNext: this.onStepNext,
      onError: this.onError,
    });
    console.log(this.steps);
    // bulmaSteps.beforeNext = this.onStepNext;
    // bulmaSteps.next_step();
    // console.log(bulmaSteps);
    // t his.steps.options.beforeNext = this.onStepNext;
    // bulmaSteps.on('beforeNext', this.onStepNext);
  }

  onError = (e) => {
    console.log(e);
  };

  onStepNext = (e) => {
    console.log('next');
    console.log(e);
    const {
      name,
      description,
      type,
    } = this.state;
    let errors = {};
    if (name.length <= 5 || name.length > 30) {
      errors = {
        ...errors,
        nameError: 'Name length must be between 5 and 30 characters',
      };
    }
    if (description.length <= 10 || description.length > 50) {
      errors = {
        ...errors,
        descriptionError: 'Description length must be between 10 and 80 characters',
      };
    }
    if (type.length <= 5 || type.length > 30) {
      errors = {
        ...errors,
        typeError: 'Type length must be between 5 and 30 characters',
      };
    }
    if (Object.keys(errors).length > 0) {
      this.setState({ ...errors });
      return ['error'];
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

  render() {
    const {
      name,
      nameError,
      description,
      descriptionError,
      type,
      typeError,
      expandTypes,
    } = this.state;
    return (
      // <div className={`${styles.container}`}>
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
          <div className="step-content has-text-centered is-active">
            <div className="field is-horizontal">
              <div className="field-label is-normal">
                <label className="label">Name</label>
              </div>
              <div className="field-body">
                <div className="field">
                  <div className="control">
                    <input
                      className="input"
                      name="name"
                      id="name"
                      type="text"
                      placeholder="Name"
                      // autoFocus
                      data-validate="require"
                      value={name}
                      onChange={this.updateName}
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
                    <input
                      className="input"
                      name="description"
                      id="description"
                      type="text"
                      placeholder="Description"
                      autoFocus
                      data-validate="require"
                      value={description}
                      onChange={this.updateDescription}
                    />
                  </div>
                  {descriptionError && (<p className="help is-danger">{descriptionError}</p>)}
                </div>
              </div>
            </div>


            <div className="field is-horizontal">
              <div className="field-label is-normal">
                <label className="label">Type</label>
              </div>
              <div className="field-body">
                <div className="field">
                  <div className="control">
                    <div className={`dropdown ${expandTypes && 'is-active'}`}>
                      <div className="dropdown-trigger">
                        <button
                          className="button"
                          type="button"
                          aria-haspopup="true"
                          aria-controls="dropdown-menu2"
                          onClick={this.toggleExpandTypes}
                        >
                          <span>Content</span>
                          <span className="icon is-small">
                            <i className="fas fa-angle-down" aria-hidden="true" />
                          </span>
                        </button>
                      </div>
                      <div className="dropdown-menu" id="dropdown-menu2" role="menu">
                        <div className="dropdown-content">
                          <div className="dropdown-item">
                            <p>
                              You can insert
                              {' '}
                              <strong>any type of content</strong>
                              {' '}
                              within the dropdown menu.
                            </p>
                          </div>
                          <hr className="dropdown-divider" />
                          <div className="dropdown-item">
                            <p>
                              You simply need to use a
                              {' '}
                              <code>&lt;div&gt;</code>
                              {' '}
                              instead.
                            </p>
                          </div>
                          <hr className="dropdown-divider" />
                          <a href="#" className="dropdown-item">
                            This is a link
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  {typeError && (<p className="help is-danger">{typeError}</p>)}
                </div>
              </div>
            </div>


            <div className="field is-horizontal">
              <div className="field-label is-normal">
                <label className="label">Type</label>
              </div>
              <div className="field-body">
                <div className="field">
                  <div className="control">
                    <input
                      className="input"
                      name="type"
                      id="type"
                      type="text"
                      placeholder="Type"
                      autoFocus
                      data-validate="require"
                      value={type}
                      onChange={this.updateType}
                    />
                  </div>
                  {typeError && (<p className="help is-danger">{typeError}</p>)}
                </div>
              </div>
            </div>
          </div>
          <div className="step-content has-text-centered">
            <div className="field is-horizontal">
              <div className="field-label is-normal">
                <label className="label">Firstname</label>
              </div>
              <div className="field-body">
                <div className="field">
                  <div className="control">
                    <input
                      className="input"
                      name="firstname"
                      id="firstname"
                      type="text"
                      placeholder="Firstname"
                      autoFocus
                      data-validate="require"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="field is-horizontal">
              <div className="field-label is-normal">
                <label className="label">Last name</label>
              </div>
              <div className="field-body">
                <div className="field">
                  <div className="control has-icon has-icon-right">
                    <input
                      className="input"
                      type="text"
                      name="lastname"
                      id="lastname"
                      placeholder="Last name"
                      data-validate="require"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="field is-horizontal">
              <div className="field-label is-normal">
                <label className="label">Email</label>
              </div>
              <div className="field-body">
                <div className="field">
                  <div className="control has-icon has-icon-right">
                    <input
                      className="input"
                      type="email"
                      name="email"
                      id="email"
                      placeholder="Email"
                      data-validate="require"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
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
          <div className="step-content has-text-centered">
            <h1 className="title is-4">Your account is now created!</h1>
          </div>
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
      // </div>
    );
  }
}

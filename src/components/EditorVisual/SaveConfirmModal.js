import React from 'react';
import PropTypes from 'prop-types';

const emptyFunction = () => {};

class SaveConfirmModal extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      error: '',
      errorMsg: '',
    };
  }

  // eslint-disable-next-line class-methods-use-this
  handleSubmit = async (e) => {
    // console.log(e);
    if (e && e.preventDefault) e.preventDefault();
    const data = new FormData(e.target);
    // eslint-disable-next-line no-unused-vars
    // const name = data.get('name');
    const category = data.get('category');
    const { onConfirm } = this.props;
    if (onConfirm) {
      onConfirm({ category });
    }
  }

  render() {
    const {
      error,
      errorMsg,
    } = this.state;
    const {
      isActive,
      onClose,
    } = this.props;

    return (
      <div className={isActive ? 'modal is-active' : 'modal'}>
        <div
          className="modal-background"
          role="button"
          tabIndex="0"
          onClick={onClose}
          onKeyUp={emptyFunction}
        />
        <div className="modal-content">
          <div className="is-fullwidth">
            <div className="column is-fullwidth">
              <div className="box">
                <h1 className="title">Save new visualization</h1>
                <form onSubmit={this.handleSubmit}>
                  {/* <div className="field">
                    <label className="label" htmlFor="name">
                    Name
                      <div className="control">
                        <input
                          defaultValue="some vis name"
                          id="name"
                          name="name"
                          className={`input ${error === 'name' ? 'is-danger' : ''}`}
                          type="text"
                          placeholder="Enter project name"
                        />
                      </div>
                    </label>
                  </div> */}
                  <div className="field">
                    <label className="label" htmlFor="category">
                    Category
                      <div className="control">
                        <input
                          defaultValue="Twitter"
                          id="category"
                          name="category"
                          className={`input ${error === 'category' ? 'is-danger' : ''}`}
                          type="text"
                          placeholder="Enter categoru eg. Twitter, Media"
                        />
                      </div>
                    </label>
                  </div>
                  <div className="field is-grouped">
                    <div className="control">
                      <button type="submit" className="button is-link">Save</button>
                    </div>
                  </div>
                  {
                  error !== '' && (
                    <p className="help is-danger">
                      {errorMsg}
                    </p>
                  )
                }
                </form>
              </div>
            </div>
          </div>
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
SaveConfirmModal.defaultProps = {
  isActive: false,
  onClose: () => {},
  // eslint-disable-next-line no-unused-vars
  onConfirm: ({ category }) => {},
};
SaveConfirmModal.propTypes = {
  isActive: PropTypes.bool,
  onClose: PropTypes.func,
  onConfirm: PropTypes.func,
};
export default SaveConfirmModal;

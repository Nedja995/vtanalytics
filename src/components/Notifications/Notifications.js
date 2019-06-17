import React, { PureComponent } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import styles from './styles.css';

import { selectUiNotificationsList } from '../../redux/reducers/ui-notifications';
import { removeNotification } from '../../redux/actions/ui-notifications';
// TYPES
export const INFO = 'INFO';
export const SUCCESS = 'SUCCESS';
export const ERROR = 'ERROR';
export const WARNING = 'WARNING';

const emptyFunction = () => {};

export default @connect(state => ({
  messages: selectUiNotificationsList(state),
}))
class Notifications extends PureComponent {
  static propTypes = {
    dispatch: PropTypes.func,
    // eslint-disable-next-line react/no-unused-prop-types
    messages: PropTypes.arrayOf(PropTypes.shape({
      id: PropTypes.string.isRequired,
      type: PropTypes.oneOf(['INFO', 'SUCCESS', 'WARNING', 'ERROR']),
      text: PropTypes.string,
    })),
  };

  static defaultProps = {
    dispatch: () => { },
    messages: [],
  }

  removeMessage = (id) => {
    const { dispatch } = this.props;
    dispatch(removeNotification(id));
  };

  MakeNotification = (id, type, text) => {
    let className = 'is-info';
    if (type === INFO) {
      className = 'is-info';
    } if (type === SUCCESS) {
      className = 'is-success';
    } if (type === WARNING) {
      className = 'is-warning';
    } if (type === ERROR) {
      className = 'is-danger';
    }
    return (
      <div key={id} className={`notification ${className}`}>
        <a
          className="delete"
          onClick={() => this.removeMessage(id)}
          onKeyDown={emptyFunction}
        />
        { text }
      </div>
    );
  };

  render() {
    const { messages } = this.props;
    return (
      <div className={`${styles.container}`}>
        {messages.map(notif => this.MakeNotification(notif.id, notif.type, notif.text))
        }
      </div>
    );
  }
}

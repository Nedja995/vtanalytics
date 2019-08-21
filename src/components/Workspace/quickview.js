import React from 'react';
import PropTypes from 'prop-types';
import bulmaQuickview from 'bulma-quickview/dist/js/bulma-quickview';


export default class QuickView extends React.PureComponent {
  static propTypes = {
    isActive: PropTypes.bool,
    onClose: PropTypes.func,
  };

  static defaultProps = {
    isActive: false,
    onClose: () => {},
  };


  constructor(props) {
    super(props);
    this.state = {
    };
  }

  componentDidMount() {
    this.quickview = bulmaQuickview.attach();
    // console.log(this.quickview);
  }

  render() {
    const { isActive, onClose } = this.props;
    return (
      <div id="quickviewDefault" className={`quickview ${isActive && 'is-active'}`}>
        <header className="quickview-header">
          <p className="title">Quickview title</p>
          <span className="delete" data-dismiss="quickview" onClick={onClose} />
        </header>

        <div className="quickview-body">
          <div className="quickview-block">
      ...
      Maybe to use this instead modals
          </div>
        </div>

        <footer className="quickview-footer" />
      </div>
    );
  }
}

import React, { Component } from 'react';
import Firebase, { FirebaseContext } from '../Firebase';

export default class AppRoot extends Component {
  constructor(props) {
    super(props);
    this.state = {
      firebase: undefined,
    };
  }

  componentDidMount() {
    // console.log('mount');
    const firebase = new Firebase();
    this.setState({ firebase });
    // this.connect();
  }

  render() {
    const { firebase } = this.state;
    return (
      <FirebaseContext.Provider value={firebase}>
        {this.props.children || null}
      </FirebaseContext.Provider>
    );
  }
}

import React from 'react';
import Firebase from './firebase';
// import Firebase, { FirebaseContext } from './Fireb

const FirebaseContext = React.createContext(null);

const instance = undefined;// new Firebase();

export const withFirebase = Component => props => (
  <FirebaseContext.Consumer>
    {firebase => <Component {...props} firebase={instance} />}
  </FirebaseContext.Consumer>
);

export default FirebaseContext;

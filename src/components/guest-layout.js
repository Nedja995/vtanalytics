import React from 'react';
import Header from './header';
import Footer from './footer';
import Notifications from './Notifications';

export default function (props) {
  // eslint-disable-next-line
  const { children, history } = props;
  return (
    <div>
      <Header history={history} />
      <Notifications />
      {children}
      <br />
      <Footer />
    </div>
  );
}

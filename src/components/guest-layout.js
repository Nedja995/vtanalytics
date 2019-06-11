import React from 'react';
import Header from './header';
import Footer from './footer';

export default function (props) {
  // eslint-disable-next-line
  const { children, history } = props;
  return (
    <div>
      <Header history={history}/>
      {children}
      <br />
      <Footer />
    </div>
  );
}

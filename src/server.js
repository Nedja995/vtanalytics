import React from 'react';
import ReduxServer from '@pawjs/redux/server';
import thunkMiddleware from 'redux-thunk';
import ReactPWAIcon from './resources/img/react-pwa.png';
import * as AppReducers from './redux/reducers';
import applyAppMiddlewares from './redux/middlewares';

export default class Server {
  constructor({ addPlugin }) {
    const reduxServer = new ReduxServer({ addPlugin });
    reduxServer.setReducers(AppReducers);
    reduxServer.addMiddleware(thunkMiddleware);
    applyAppMiddlewares(middleware => reduxServer.addMiddleware(middleware));

    // reduxServer.addMiddleware(loggerMiddleware);
    // If you want to add some redux enahncers
    // reduxServer.addEnhancer(SomeEnhancer);
    addPlugin(reduxServer);

    // ...
  }

  // eslint-disable-next-line
  apply(serverHandler) {
    // serverHandler.hooks.beforeHtmlRender.tapPromise('DSNPreCache', async (Application) => {
    //   const { htmlProps: { head } } = Application;
    //   head.push(<link key="dns-precache-demo-cdn" rel="preconnect" href="https://demo-cdn.reactpwa.com" />);
    //   head.push(<link key="dns-precache-codefund" rel="preconnect" href="https://codefund.app" />);
    //   head.push(<link key="dns-precache-google-analytics" rel="preconnect" href="https://www.google-analytics.com" />);
    //   head.push(<link key="dns-precache-googletagmanager" rel="preconnect" href="https://www.googletagmanager.com" />);
    //   head.push(<link key="dns-precache-cdn-codefund" rel="preconnect" href="https://cdn2.codefund.app" />);
    //   head.push(<meta key="meta-theme-color" name="theme-color" content="#209cee" />);
    //   //
    // });

    serverHandler.hooks.beforeHtmlRender.tapPromise('AddFavIcon', async (Application) => {
      const { htmlProps: { head } } = Application;
      head.push(<link key="favicon" rel="shortcut icon" type="image/png" href={ReactPWAIcon} />);
      return true;
    });


    // serverHandler.hooks.beforeHtmlRender.tapPromise('LoadExternCSS', async (Application) => {
    //   const { htmlProps: { head } } = Application;
    //   head.push(<link key="font-awesome" rel="stylesheet" type="text/css" href="https://maxcdn.bootstrapcdn.com/font-awesome/4.7.0/css/font-awesome.min.css" />);
    // });


    // serverHandler.hooks.beforeHtmlRender.tapPromise('AddCodeFundScript', async (Application) => {
    //   Application.htmlProps.footer.push(<script id="ionicons" key="ionicons" src="https://unpkg.com/ionicons@4.5.9-1/dist/ionicons.js" />);
    // });

    // serverHandler.hooks.beforeHtmlRender.tapPromise('AddCodeFundScript', async (Application) => {
    //   Application.htmlProps.footer.push(<script id="ionicons" key="ionicons" type="module" src="https://unpkg.com/ionicons@4.5.9-1/dist/ionicons/ionicons.esm.js" />);
    //   Application.htmlProps.footer.push(<script id="ionicons2" key="ionicons2" nomodule="" src="https://unpkg.com/ionicons@4.5.9-1/dist/ionicons/ionicons.js" />);
    // });

    // serverHandler.hooks.beforeHtmlRender.tapPromise('AddCodeFundScript', async (Application) => {
    //   Application.htmlProps.footer.push(<script id="js-codefund" async key="codefund" data-src="https://codefund.app/properties/136/funder.js" />);
    // });

    // serverHandler.hooks.beforeHtmlRender.tapPromise('AddGoogleTracking', async (Application) => {
    //   Application.htmlProps.footer.push(<script async key="googleanalyticslink" src="https://www.googletagmanager.com/gtag/js?id=UA-108804791-2" />);
    //   Application.htmlProps.footer.push(<script
    //     key="googleanalyticsscript"
    //     // eslint-disable-next-line
    //     dangerouslySetInnerHTML={{
    //       __html: `window.dataLayer = window.dataLayer || [];
    //         function gtag(){dataLayer.push(arguments);}
    //         gtag('js', new Date());
    //         gtag('config', 'UA-108804791-2');`,
    //     }}
    //   />);
    // });
    serverHandler
      .hooks
      .reduxInitialState
      .tapPromise('AppInitialState', async ({ getInitialState, setInitialState }) => {
        const initialState = Object.assign({}, getInitialState());
        // You can also wait for something async to happen
        // await fetch("/api/counter/details") and add it to the initial state if needed
        setInitialState(initialState);
      });
  }
}

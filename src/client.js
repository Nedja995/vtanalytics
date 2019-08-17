// Bulma CSS for light weight CSS. One can any css framework
import './resources/css/global.scss';
// import 'bulma/css/bulma.min.css';
// import 'bulma-steps/dist/css/';
import bulmaSteps from 'bulma-steps/dist/js/bulma-steps';
import bulmaQuickview from 'bulma-quickview/dist/js/bulma-quickview';
import 'bulma-helpers/css/bulma-helpers.min.css';
import 'bulma-switch/dist/css/bulma-switch.min.css';
import 'bulma-checkradio/dist/css/bulma-checkradio.min.css';
// import 'bulma-switch/dist/css/bulma-switch.sass';
import './resources/css/util.scss';
import './resources/css/global.css';
import '../node_modules/react-grid-layout/css/styles.css';
import '../node_modules/react-resizable/css/styles.css';
// import './resources/mobiriseicons/mobirise/style.css';
import '../node_modules/@fortawesome/fontawesome-free/css/all.css';

import ReduxClient from '@pawjs/redux/client';
import thunkMiddleware from 'redux-thunk';
import * as AppReducers from './redux/reducers';
import applyAppMiddlewares from './redux/middlewares';

// bulmaSteps.attach();

export default class Client {
  advertiseTimeout = 0;

  constructor({ addPlugin }) {
    const reduxClient = new ReduxClient({ addPlugin });
    reduxClient.setReducers(AppReducers);
    reduxClient.addMiddleware(thunkMiddleware);
    applyAppMiddlewares(middleware => reduxClient.addMiddleware(middleware));
    // reduxClient.addMiddleware(loggerMiddleware);
    // If you want to add some redux enahncers
    // reduxClient.addEnhancer(SomeEnhancer);
    addPlugin(reduxClient);

    // ...
  }

  clearAdvertiseTimeout() {
    if (this.advertiseTimeout) {
      clearTimeout(this.advertiseTimeout);
    }
    this.advertiseTimeout = 0;
  }

  advertise() {
    this.clearAdvertiseTimeout();
    this.advertiseTimeout = setTimeout(() => {
      let codeFundDiv = document.getElementById('codefund_ad');
      if (!codeFundDiv) {
        codeFundDiv = document.createElement('div');
        codeFundDiv.id = 'codefund';
        const footerElement = document.querySelector('footer.footer');
        if (footerElement) {
          const jsCodefund = document.getElementById('js-codefund');
          if (jsCodefund) {
            footerElement.appendChild(codeFundDiv);
            if (jsCodefund.src) {
              const newJsCodefund = document.createElement('script');
              setTimeout(() => {
                newJsCodefund.src = `${jsCodefund.getAttribute('data-src')}?v=${(new Date()).getTime()}`;
                newJsCodefund.id = jsCodefund.id;
                newJsCodefund.setAttribute('data-src', jsCodefund.getAttribute('data-src'));
                jsCodefund.remove();
                document.body.append(newJsCodefund);
              }, 100);
              //
            } else {
              jsCodefund.src = jsCodefund.getAttribute('data-src');
            }
          }
        }
      } else {
        const jsCodefund = document.getElementById('js-codefund');
        if (jsCodefund) {
          if (jsCodefund.src) {
            const newJsCodefund = document.createElement('script');
            setTimeout(() => {
              newJsCodefund.src = `${jsCodefund.getAttribute('data-src')}`;
              newJsCodefund.id = jsCodefund.id;
              newJsCodefund.setAttribute('data-src', jsCodefund.getAttribute('data-src'));
              jsCodefund.remove();
              document.body.append(newJsCodefund);
            }, 100);
          } else {
            jsCodefund.src = jsCodefund.getAttribute('data-src');
          }
        }
      }
    }, 100);
  }

  static googleTrack() {
    if (typeof window.gtag === 'function') {
      window.gtag('config', 'UA-108804791-2', {
        page_path: window.location.pathname,
      });
    }
  }

  // eslint-disable-next-line class-methods-use-this
  apply(clientHandler) {
    // clientHandler.hooks.locationChange.tapPromise('ReloadAds', async () => this.advertise());
    // clientHandler.hooks.locationChange.tapPromise('ReloadGoogleTrack', async () => Client.googleTrack());
    // clientHandler.hooks.renderComplete.tap('ReloadAds', async () => this.advertise());
    clientHandler
      .hooks
      .reduxInitialState
      .tapPromise('ReduxInitialState', async ({ getInitialState, setInitialState }) => {
        const initialState = Object.assign({}, getInitialState());
        // You can also wait for something async to happen
        // await fetch("/api/counter/details") and add it to the initial state if needed
        setInitialState(initialState);
      });
  }
}

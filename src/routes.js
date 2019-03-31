import GuestRoutes from './pages/guest';
import AuthRoutes from './pages/auth';
// import SplashScreen from './pages/splash';

export default class Routes {
  // eslint-disable-next-line
  apply(routeHandler) {
    routeHandler.setPwaSchema({
      name: 'VincaTect Analytics',
      short_name: 'VTAnalytics',
    });
    routeHandler.setDefaultSeoSchema({
      title: 'VTAnalytics',
    });

    const routes = [
      ...GuestRoutes,
      ...AuthRoutes,
      // ...SplashScreen,
    ];

    routeHandler.hooks.initRoutes.tapPromise('AppRoutes', async () => {
      routeHandler.addRoutes(routes);
    });
  }
}

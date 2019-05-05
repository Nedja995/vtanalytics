import GuestRoutes from './pages/guest';
import AuthRoutes from './pages/auth';

export default class Routes {
  // eslint-disable-next-line
  apply(routeHandler) {
    routeHandler.setPwaSchema({
      name: 'VT Analytics',
      short_name: 'VTAnalytics',
    });
    routeHandler.setDefaultSeoSchema({
      title: 'VTAnalytics',
    });

    const routes = [
      ...GuestRoutes,
      ...AuthRoutes,
    ];

    routeHandler.hooks.initRoutes.tapPromise('AppRoutes', async () => {
      routeHandler.addRoutes(routes);
    });
  }
}

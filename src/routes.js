import GuestRoutes from './pages/guest';
import AuthRoutes from './pages/auth';
import keywords from './pages/keywords';

const NAME = 'Vega Elasticsearch Dashboard';
const SHORT_NAME = 'VEDashboard';
const DESCRIPTION = 'Open-source Elasticsearch Vega dashboard progressive web application.';

export default class Routes {
  // eslint-disable-next-line
  apply(routeHandler) {
    routeHandler.setPwaSchema({
      name: NAME,
      short_name: SHORT_NAME,
      description: DESCRIPTION,
      keywords,
      lang: 'en-US',
      orientation: 'any',
    });
    routeHandler.setDefaultSeoSchema({
      title: SHORT_NAME,
      keywords,
      // image: "http://example.com/img.jpg",
      type: 'analytics', // article/product
      description: DESCRIPTION,
      site_name: SHORT_NAME,
      lang: 'en-US',
      orientation: 'any',
      twitter: {
        site: '',
        creator: '',
      },
      facebook: {
        admins: [],
      },
      type_details: {
        section: 'analytics/dashboard', // Lifestyle/sports/news
        published_time: '',
        modified_time: '',
      },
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

import LoginImage from '../resources/img/seo/login.png';

export default [
  {
    path: '/login',
    exact: true,
    component: () => import('../components/User/Login'),
    seo: {
      title: 'Login | VTAnalytics',
      description: 'Implementing Auth with ReactPWA is simple. Check out this fake auth example for more details',
      image: LoginImage,
    },
  },
  {
    path: '/register',
    exact: true,
    component: () => import('../components/User/Register'),
    seo: {
      title: 'Register | VTAnalytics',
      description: 'Implementing Auth with ReactPWA is simple. Check out this fake auth example for more details',
      image: LoginImage,
    },
  },
  {
    path: '/logout',
    exact: true,
    component: () => import('../components/logout'),
    seo: {
      title: 'Logging out...',
    },
  },
  {
    path: '/dashboard',
    exact: true,
    component: () => import('../components/dashboard'),
    seo: {
      title: 'User dashboard | VTAnalytics',
    },
  },
];

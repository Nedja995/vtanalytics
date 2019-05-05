import LoginImage from '../resources/img/seo/login.png';

export default [
  {
    path: '/login',
    exact: true,
    component: () => import('../components/User/Login'),
    seo: {
      title: 'Login | VTAnalytics',
      description: 'Login to access more features like making new projects and edit existing',
      image: LoginImage,
    },
  },
  {
    path: '/register',
    exact: true,
    component: () => import('../components/User/Register'),
    seo: {
      title: 'Register | VTAnalytics',
      description: 'Register but currently not supported',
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
];

export interface NavigationItem {
  id: string;
  title: string;
  type: 'item' | 'collapse' | 'group';
  translate?: string;
  icon?: string;
  hidden?: boolean;
  url?: string;
  classes?: string;
  groupClasses?: string;
  exactMatch?: boolean;
  external?: boolean;
  target?: boolean;
  breadcrumbs?: boolean;
  children?: NavigationItem[];
  link?: string;
  description?: string;
  path?: string;
}

export const NavigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      {
        id: 'home',
        title: 'Home',
        type: 'item',
        classes: 'nav-item',
        url: '/dashboard/home',
        icon: 'dashboard',
        breadcrumbs: false
      }
    ]
  },
  // {
  //   id: 'authentication',
  //   title: 'Authentication',
  //   type: 'group',
  //   icon: 'icon-navigation',
  //   children: [
  //     {
  //       id: 'login',
  //       title: 'Login',
  //       type: 'item',
  //       classes: 'nav-item',
  //       url: '/login',
  //       icon: 'login',
  //       target: true,
  //       breadcrumbs: false
  //     },
  //     {
  //       id: 'register',
  //       title: 'Register',
  //       type: 'item',
  //       classes: 'nav-item',
  //       url: '/register',
  //       icon: 'profile',
  //       target: true,
  //       breadcrumbs: false
  //     }
  //   ]
  // },
  {
    id: 'utilities',
    title: 'Blog Management',
    type: 'group',
    icon: 'icon-navigation',
    children: [
      // {
      //   id: 'typography',
      //   title: 'Blog Managment',
      //   type: 'item',
      //   classes: 'nav-item',
      //   url: '/typography',
      //   icon: 'font-size'
      // },

        {
        id: 'blog',
        title: 'Blog Managment',
        type: 'item',
        classes: 'nav-item',
        url: '/blog',
        icon: 'font-size'
      },
       {
        id: 'category',
        title: 'Category Managment',
        type: 'item',
        classes: 'nav-item',
        url: '/category',
        icon: 'ant-design'
      },
      // {
      //   id: 'color',
      //   title: 'Colors',
      //   type: 'item',
      //   classes: 'nav-item',
      //   url: '/color',
      //   icon: 'bg-colors'
      // },
      // {
      //   id: 'ant-icons',
      //   title: 'Ant Icons',
      //   type: 'item',
      //   classes: 'nav-item',
      //   url: 'https://ant.design/components/icon',
      //   icon: 'ant-design',
      //   target: true,
      //   external: true
      // }
    ]
  },

  // {
  //   id: 'other',
  //   title: 'User Managment',
  //   type: 'group',
  //   icon: 'icon-navigation',
  //   children: [
  //     {
  //       id: 'sample-page',
  //       title: 'User Managment',
  //       type: 'item',
  //       url: '/users',
  //       classes: 'nav-item',
  //       icon: 'chrome'
  //     },
  //     {
  //       id: 'document',
  //       title: 'Document',
  //       type: 'item',
  //       classes: 'nav-item',
  //       url: 'https://vtcs.gitbook.io/angular/',
  //       icon: 'question',
  //       target: true,
  //       external: true
  //     }
  //   ]
  // }
];

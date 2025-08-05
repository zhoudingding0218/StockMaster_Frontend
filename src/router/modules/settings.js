import layout from '@/layout'
export default {
  path: '/settings',
  component: layout,
  meta: { title: 'Settings', roles: ['admin'] },
  children: [{
    path: '',
    name: 'settings',
    component: () => import('@/views/settings'),
    meta: {
      title: 'Settings',
      icon: 'setting',
      roles: ['admin']
    }
  }]
}

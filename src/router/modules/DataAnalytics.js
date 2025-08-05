import layout from '@/layout'
export default {
  path: '/dataAnalytics',
  component: layout,
  meta: { title: 'DataAnalytics', roles: ['admin'] },
  children: [{
    path: '',
    name: 'dataAnalytics',
    component: () => import('@/views/dataAnalytics'),
    meta: {
      title: 'DataAnalytics',
      icon: 'chart',
      roles: ['admin']
    }
  }]
}

import layout from '@/layout'
export default {
  path: '/inventory',
  component: layout,
  meta: { title: 'Inventory', roles: ['admin', 'inventory staff'] },
  children: [{
    path: '',
    name: 'inventory',
    component: () => import('@/views/inventory'),
    meta: {
      title: 'Inventory',
      icon: 'table',
      roles: ['admin']
    }
  }, {
    path: 'history/:id?',
    component: () => import('@/views/inventory/history.vue'),
    hidden: true,
    meta: {
      title: 'InventoryHistory'
    }
  }]
}

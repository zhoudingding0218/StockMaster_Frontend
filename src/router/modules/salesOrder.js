import layout from '@/layout'
export default {
  path: '/salesOrder',
  component: layout,
  meta: { title: 'SalesOrder', roles: ['admin', 'sales staff', 'inventory staff'] },
  children: [{
    path: '',
    name: 'salesOrder',
    component: () => import('@/views/salesOrder'),
    meta: {
      title: 'SalesOrder',
      icon: 'shopping',
      roles: ['admin']
    }
  }, {
    path: 'add',
    component: () => import('@/views/salesOrder/add.vue'),
    hidden: true,
    meta: {
      title: 'AddSalesOrder'
    }
  }, {
    path: 'detail/:id?',
    component: () => import('@/views/salesOrder/detail.vue'),
    hidden: true,
    meta: {
      title: 'SalesOrderDetail'
    }
  }]
}

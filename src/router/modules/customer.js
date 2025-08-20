import layout from '@/layout'
export default {
  path: '/customer',
  component: layout,
  meta: { title: 'Customer', roles: ['admin', 'sales staff'] },
  children: [{
    path: '',
    name: 'customer',
    component: () => import('@/views/customer'),
    meta: {
      title: 'Customer',
      icon: 'international'
    }
  }, {
    path: 'detail/:id?',
    component: () => import('@/views/customer/detail.vue'),
    hidden: true,
    meta: {
      title: 'CustomerDetail'
    }
  }, {
    path: 'add',
    component: () => import('@/views/customer/add.vue'),
    hidden: true,
    meta: {
      title: 'AddCustomer'
    }
  }, {
    path: 'update/:id?',
    component: () => import('@/views/customer/add.vue'),
    hidden: true,
    meta: {
      title: 'UpdateCustomer'
    }
  }]
}

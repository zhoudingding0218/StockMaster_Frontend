import layout from '@/layout'
export default {
  path: '/product',
  component: layout,
  meta: { title: 'Product', roles: ['admin', 'sales staff'] },
  children: [{
    path: '',
    name: 'product',
    component: () => import('@/views/product'),
    meta: {
      title: 'Product',
      icon: 'theme',
      roles: ['admin']
    }
  }, {
    path: 'detail/:id?',
    component: () => import('@/views/product/detail.vue'),
    hidden: true,
    meta: {
      title: 'ProductDetail'
    }
  }]
}

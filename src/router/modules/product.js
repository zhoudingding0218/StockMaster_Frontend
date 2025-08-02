import layout from '@/layout'
export default {
  path: '/product',
  component: layout,
  meta: { title: 'Product' },
  children: [{
    path: '',
    name: 'product',
    component: () => import('@/views/product'),
    meta: {
      title: 'Product',
      icon: 'theme'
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

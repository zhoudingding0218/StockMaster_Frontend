import customerRouter from './modules/customer'
import DataAnalyticsRouter from './modules/DataAnalytics'
import inventoryRouter from './modules/inventory'
import productRouter from './modules/product'
import salesOrderRouter from './modules/salesOrder'
import settingsRouter from './modules/settings'

export const asyncRoutes = [
  productRouter,
  salesOrderRouter,
  inventoryRouter,
  customerRouter,
  DataAnalyticsRouter,
  settingsRouter,
  { path: '*', redirect: '/404', hidden: true }
]

export default asyncRoutes

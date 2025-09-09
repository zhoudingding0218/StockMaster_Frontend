import router from '@/router'
import nprogress from 'nprogress'
import 'nprogress/nprogress.css'
import store from '@/store'

const whiteList = ['/login', '/404', '/resetPassword']
router.beforeEach(async(to, from, next) => {
  nprogress.start()
  if (store.getters.token) {
    // if token exists
    if (to.path === '/login') {
      // to dashboard
      next('/')
      nprogress.done()
    } else {
      let role = store.state.user.role
      if (!role) {
        try {
          await store.dispatch('user/getUserInfo', store.state.user.id)
          role = store.state.user.role
          const accessRoutes = await store.dispatch('permission/generateRoutes', role)
          router.addRoutes(accessRoutes)
          return next({ ...to, replace: true })
        } catch (error) {
          await store.dispatch('user/logout')
          return next('/login')
        }
      }
      next()
    }
  } else {
    // if token not exists
    if (whiteList.includes(to.path)) {
      next()
    } else {
      next('/login') // to login page
      nprogress.done()
    }
  }
})

router.afterEach(() => {
  nprogress.done()
})

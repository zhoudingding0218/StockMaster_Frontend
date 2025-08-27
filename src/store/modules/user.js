import { getToken, setToken, removeToken } from '@/utils/auth'
import { login, getRole } from '@/api/user'
const state = {
  token: getToken(), // 从缓存中读取初始值
  role: '' // 存储用户roleName
}

const mutations = {
  setToken(state, token) {
    state.token = token
    // 同步到缓存
    setToken(token)
  },
  removeToken(state) {
    // 删除Vuex的token
    state.token = null
    removeToken()
  },
  setUserRole(state, roleName) {
    state.role = roleName
  },
  setUserName(state, userName) {
    state.userName = userName
  }
}

const actions = {
  // context上下文，传入参数
  async login(context, data) {
    const result = await login(data)
    context.commit('setToken', result.token)
  },
  // 获取用户的role
  async getRole(context) {
    const result = await getRole()
    context.commit('setUserRole', result)
  },
  // 退出登录的action
  logout(context) {
    context.commit('removeToken') // 删除token
    context.commit('setUserRole', '')
  }
}

export default {
  namespaced: true, // 开启命名空间
  state,
  mutations,
  actions
}

import { getToken, setToken, removeToken } from '@/utils/auth'
import { login, getRole } from '@/api/user'
const state = {
  token: getToken(), // get token from localStorage
  role: '' // store user role
}

const mutations = {
  setToken(state, token) {
    state.token = token
    // Synchronize to cache
    setToken(token)
  },
  removeToken(state) {
    // Delete Vuex's token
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
  // login
  async login(context, data) {
    const result = await login(data)
    context.commit('setToken', result.token)
  },
  // get user role
  async getRole(context) {
    const result = await getRole()
    context.commit('setUserRole', result)
  },
  // logout
  logout(context) {
    context.commit('removeToken') // delete token
    context.commit('setUserRole', '')
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}

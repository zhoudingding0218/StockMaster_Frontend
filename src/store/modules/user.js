import { getToken, setToken, removeToken } from '@/utils/auth'
import { login, getUserInfo } from '@/api/user'
const state = {
  token: getToken(), // get token from localStorage
  role: '', // store user role
  userName: '',
  id: null
}

const mutations = {
  setToken(state, result) {
    state.token = result.token
    state.id = result.id
    // Synchronize to cache
    setToken(result.token)
  },
  removeToken(state) {
    // Delete Vuex's token
    state.token = null
    removeToken()
  },
  setUserInfo(state, user) {
    state.role = user.role
    state.userName = user.username
  }
}

const actions = {
  // login
  async login(context, data) {
    const result = await login(data)
    context.commit('setToken', result)
  },
  // get user info
  async getUserInfo(context, id) {
    const result = await getUserInfo(id)
    context.commit('setUserInfo', result)
  },
  // logout
  logout(context) {
    context.commit('removeToken') // delete token
    context.commit('setUserInfo', '')
  }
}

export default {
  namespaced: true,
  state,
  mutations,
  actions
}

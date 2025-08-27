import request from '@/utils/request'

export function login(data) {
  return request({
    url: '/user/login',
    method: 'post',
    data
  })
}

export function updatePassword(data) {
  return request({
    url: '/user/updatePassword',
    method: 'put',
    data
  })
}

export function getUserList(params) {
  return request({
    url: '/user/list',
    params
  })
}

export function getRoleList() {
  return request({
    url: '/role/list'
  })
}

export function getPermissionList(id) {
  return request({
    url: `/role/permission/${id}`,
    id
  })
}

export function save(data) {
  return request({
    url: '/user',
    method: 'post',
    data
  })
}

export function getUserInfo(id) {
  return request({
    url: `/user/${id}`
  })
}

export function update(data) {
  return request({
    url: '/user',
    method: 'put',
    data
  })
}

export function deleteUser(email) {
  return request({
    url: `/user/${email}`,
    method: 'delete'
  })
}

export function getRole() {
  return request({
    url: '/user/role'
  })
}

export function getUserName() {
  return request({
    url: '/user/username'
  })
}

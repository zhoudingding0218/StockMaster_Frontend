import request from '@/utils/request'

export function getCustomerList(params) {
  return request({
    url: '/customer/list',
    params
  })
}

export function saveCustomer(data) {
  return request({
    url: '/customer',
    method: 'post',
    data
  })
}

export function getCustomerInfo(id) {
  return request({
    url: `/customer/${id}`
  })
}

export function updateCustomer(data) {
  return request({
    url: '/customer',
    method: 'put',
    data
  })
}

export function getAllCustomer() {
  return request({
    url: '/customer/all'
  })
}

export function getCustomerOrder(id) {
  return request({
    url: `/customer/order/${id}`
  })
}

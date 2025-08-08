import request from '@/utils/request'

export function getInventoryList(params) {
  return request({
    url: '/inventory/list',
    params
  })
}

export function getInventoryTrasactionList(params) {
  return request({
    url: '/inventory/transaction/list',
    params
  })
}

export function getInventoryInfo(id) {
  return request({
    url: `/inventory/${id}`
  })
}

export function saveInventoryTransaction(data) {
  return request({
    url: '/inventory',
    method: 'post',
    data
  })
}

export function getInventoryBySkuCode(skuCode) {
  return request({
    url: `/inventory/skuCode/${skuCode}`
  })
}


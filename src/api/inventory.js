import request from '@/utils/request'

export function getInventoryList(params) {
  return request({
    url: '/inventory/list',
    params
  })
}


import request from '@/utils/request'

export function getSalesOrderList(params) {
  return request({
    url: '/order/list',
    params
  })
}

export function saveSalesOrder(data) {
  return request({
    url: '/order',
    method: 'post',
    data
  })
}

export function getSalesOrderInfo(id) {
  return request({
    url: `/order/${id}`
  })
}

export function updateStatus(status, id) {
  return request({
    url: `/order/status/${status}`,
    method: 'put',
    params: { id }
  })
}

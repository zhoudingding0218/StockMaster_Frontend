import request from '@/utils/request'

export function getReceiverList() {
  return request({
    url: '/configuration/receiver'
  })
}

export function getConfigurationList(type) {
  return request({
    url: `/configuration/list/${type}`
  })
}

export function getUserEmailList() {
  return request({
    url: '/configuration/userEmailList'
  })
}

export function addConfiguration(data) {
  return request({
    url: '/configuration',
    method: 'post',
    data
  })
}

export function deleteConfiguration(id) {
  return request({
    url: `/configuration/${id}`,
    method: 'delete'
  })
}


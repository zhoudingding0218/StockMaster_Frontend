import request from '@/utils/request'

export function getDateList(params) {
  return request({
    url: '/common/dateList',
    params
  })
}

export function getTopSellingRank(params) {
  return request({
    url: '/data/topSellingRank',
    params
  })
}

export function getOverviewData(date) {
  return request({
    url: `/data/overview/${date}`
  })
}

export function getSalesTrend(params) {
  return request({
    url: '/data/salesTrend',
    params
  })
}

export function getSalesForecast(params) {
  return request({
    url: '/data/salesForecast',
    params
  })
}

export function getStockAlert() {
  return request({
    url: '/data/inventoryAlert'
  })
}

export function sendInventoryAlert() {
  return request({
    url: '/data/sendEmail'
  })
}

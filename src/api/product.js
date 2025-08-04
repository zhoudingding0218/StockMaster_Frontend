import request from '@/utils/request'

export function getProductList(params) {
  return request({
    url: '/product/list',
    params
  })
}

export function uploadImage(file) {
  const formData = new FormData()
  formData.append('file', file)

  return request({
    url: '/common/upload',
    method: 'post',
    data: formData,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

export function saveProduct(data) {
  return request({
    url: '/product',
    method: 'post',
    data
  })
}

export function getProductInfo(id) {
  return request({
    url: `/product/${id}`
  })
}

export function updateProduct(data) {
  return request({
    url: '/product',
    method: 'put',
    data
  })
}

export function deleteProduct(id) {
  return request({
    url: `/product/${id}`,
    method: 'delete'
  })
}

export function updateProductStatus(status, id) {
  return request({
    url: `/product/status/${status}`,
    method: 'put',
    params: { id }
  })
}

export function getProductType() {
  return request({
    url: '/product/allType'
  })
}

export function getProductSku(params) {
  return request({
    url: '/product/allSkuCode',
    params
  })
}

export function getProductNumber(params) {
  return request({
    url: '/product/allProductNumber',
    params
  })
}

export function getProductColor(params) {
  return request({
    url: '/product/allProductColor',
    params
  })
}

export function getProductSize(params) {
  return request({
    url: '/product/allProductSize',
    params
  })
}
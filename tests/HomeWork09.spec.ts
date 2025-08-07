import { expect, test } from '@playwright/test'

import { StatusCodes } from 'http-status-codes'

// PUT requests
test('PUT request, order with correct data should receive 200', async ({ request }) => {
  const requestParameters = {
    api_key: '1234567890123456' ,
  }
  const requestBody = {
    status: 'OPEN',
    courierId: 0,
    customerName: 'Kert',
    customerPhone: '5234512',
    comment: 'comment',
    id: 0,
  }
  const response = await request.put('https://backend.tallinn-learning.ee/test-orders/9', {
    headers: requestParameters,
    data: requestBody,
  })
  console.log('response status:', response.status())
  console.log('response body:', await response.json())
  expect(response.status()).toBe(StatusCodes.OK)
})

test('PUT request, order with incorrect data should receive 400', async ({ request }) => {
  const requestParameters = {
    api_key: '1234567890123456' ,
  }
  const requestBody = {
    status: 'CLOSED',
    courierId: 0,
    customerName: 'Kert',
    customerPhone: '5234512',
    comment: 'comment',
    id: 0,
  }
  const response = await request.put('https://backend.tallinn-learning.ee/test-orders/9', {
    headers: requestParameters,
    data: requestBody,
  })
  console.log('response status:', response.status())
  console.log('response body:', await response.text())
  expect(response.status()).toBe(StatusCodes.BAD_REQUEST)
})

test('PUT request, order with wrong api_key should receive 400', async ({ request }) => {
  const requestParameters = {
    api_key: '0' ,
  }
  const requestBody = {
    status: 'CLOSED',
    courierId: 0,
    customerName: 'Kert',
    customerPhone: '5234512',
    comment: 'comment',
    id: 0,
  }
  const response = await request.put('https://backend.tallinn-learning.ee/test-orders/7', {
    headers: requestParameters,
    data: requestBody,
  })
  console.log('response status:', response.status())
  console.log('response body:', await response.text())
  expect(response.status()).toBe(StatusCodes.BAD_REQUEST)
})

//DELETE requests
test('DELETE order with correct data should receive 204', async ({ request }) => {
  const requestParameters = {
    api_key: '1234567890123456' ,
  }
  const response = await request.delete('https://backend.tallinn-learning.ee/test-orders/2', {
    headers: requestParameters,
  })
  console.log('response status:', response.status())
  console.log('response body:', await response.text())
  expect(response.status()).toBe(StatusCodes.NO_CONTENT)
})

test('DELETE order with incorrect data should receive 400', async ({ request }) => {
  const requestParameters = {
    api_key: '1234567890123456' ,
  }
  const response = await request.delete('https://backend.tallinn-learning.ee/test-orders/abc', {
    headers: requestParameters,
  })
  console.log('response status:', response.status())
  console.log('response body:', await response.text())
  expect(response.status()).toBe(StatusCodes.BAD_REQUEST)
})

//GET requests
test('GET request with the valid order id should receive code 200', async ({ request }) => {
  const response = await request.get('https://backend.tallinn-learning.ee/test-orders/1')
  console.log('response body:', await response.json())
  console.log('response headers:', response.headers())
  expect(response.status()).toBe(StatusCodes.OK)
})

test('GET request with the invalid order id should receive code 400', async ({ request }) => {
  const response = await request.get('https://backend.tallinn-learning.ee/test-orders/77')
  console.log('response body:', await response.json())
  console.log('response headers:', response.headers())
  expect(response.status()).toBe(StatusCodes.BAD_REQUEST)
})

test('GET request with the non-existent order id should receive code 400', async ({ request }) => {
  const response = await request.get('https://backend.tallinn-learning.ee/test-orders/abc')
  console.log('response body:', await response.json())
  console.log('response headers:', response.headers())
  expect(response.status()).toBe(StatusCodes.BAD_REQUEST)
})
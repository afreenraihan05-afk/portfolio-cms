import test from 'node:test'
import assert from 'node:assert/strict'

// The backend must be running before these tests
const API = 'http://localhost:5001/api'
let token = ''
let id = ''

const call = (path, method = 'GET', body) =>
  fetch(API + path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  })

test('wrong password is rejected', async () => {
  const res = await call('/auth/login', 'POST', { email: 'afreen@example.com', password: 'wrong-password' })
  assert.ok([400, 401].includes(res.status))
})

test('creating a project needs a token', async () => {
  const res = await call('/projects', 'POST', { title: 'No token', description: 'Should fail' })
  assert.equal(res.status, 401)
})

test('admin can log in', async () => {
  const res = await call('/auth/login', 'POST', { email: 'afreen@example.com', password: process.env.ADMIN_PASSWORD })
  assert.equal(res.status, 200)
  token = (await res.json()).token
  assert.ok(token)
})

test('create a draft project', async () => {
  const res = await call('/projects', 'POST', { title: 'Test project', description: 'Created by the API test', techStack: [], published: false })
  assert.ok(res.ok)
  id = (await res.json())._id
  assert.ok(id)
})

test('read, update and delete the project', async () => {
  const all = await (await call('/projects/all')).json()
  assert.ok(all.some((p) => p._id === id))
  assert.ok((await call(`/projects/${id}`, 'PUT', { title: 'Test project updated' })).ok)
  assert.ok((await call(`/projects/${id}`, 'DELETE')).ok)
})

import { test } from '@japa/runner'

test.group('registration show', () => {
  test('show login page', async ({ client, route }) => {
    const response = await client.get(route('auth.login'))
      .withInertia()

    response.assertInertiaComponent('auth/login')
    response.assertStatus(200)
  })
})

import { test } from '@japa/runner'

test.group('registration show', (group) => {
  test('show registration page', async ({ client, route }) => {
    const response = await client.get(route('auth.register'))
      .withInertia()

    response.assertInertiaComponent('auth/register')
    response.assertStatus(200)
  })
})

import { UserFactory } from '#database/factories/user_factory'
import testUtils from '@adonisjs/core/services/test_utils'
import { test } from '@japa/runner'

test.group('logout', (group) => {
  group.each.setup(() => testUtils.db().truncate())

  test('logout authenticated user', async ({ client, assert, route }) => {
    const user = await UserFactory.create()

    const response = await client.post(route('logout'))
      .loginAs(user)
      .withCsrfToken()
      .withInertia()

    response.assertRedirectsTo('/auth/login')
    response.assertStatus(200)
  })

  test('logout when not authenticated', async ({ client, assert, route }) => {
    const response = await client.post(route('logout'))
      .withCsrfToken()
      .withInertia()

    response.assertRedirectsTo('/auth/login')
    response.assertStatus(200)
  })
})

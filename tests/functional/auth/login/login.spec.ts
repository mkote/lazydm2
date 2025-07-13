import { UserFactory } from '#database/factories/user_factory'
import User from '#models/user'
import testUtils from '@adonisjs/core/services/test_utils'
import { test } from '@japa/runner'

test.group('login', (group) => {
  group.each.setup(() => testUtils.db().truncate())

  test('login with valid credentials', async ({ client, assert, route }) => {
    const user = await UserFactory.create()

    const loginData = {
      email: user.email,
      password: 'password',
    }

    const response = await client
      .post(route('auth.login.store'))
      .json(loginData)
      .withCsrfToken()
      .withInertia()

    response.assertRedirectsTo('/')
    response.assertStatus(200)

    // For successful login, just check the redirect and that user exists
    const loggedInUser = await User.findBy('email', loginData.email)
    assert.isNotNull(loggedInUser)
  })

  test('login with invalid email shows validation error', async ({ client, assert, route }) => {
    const loginData = {
      email: 'nonexistent@example.com',
      password: 'password',
    }

    const response = await client
      .post(route('auth.login.store'))
      .json(loginData)
      .withCsrfToken()
      .withInertia()

    response.assertStatus(200)
    response.assertInertiaPropsContains({
      errors: { E_INVALID_CREDENTIALS: 'Invalid user credentials' },
    })
  })

  test('login with invalid password shows validation error', async ({ client, assert, route }) => {
    const user = await UserFactory.create()

    const loginData = {
      email: user.email,
      password: 'wrongpassword',
    }

    const response = await client
      .post(route('auth.login.store'))
      .json(loginData)
      .withCsrfToken()
      .withInertia()

    response.assertStatus(200)
    response.assertInertiaPropsContains({
      errors: { E_INVALID_CREDENTIALS: 'Invalid user credentials' },
    })
  })

  test('login with missing fields shows validation errors', async ({ client, assert, route }) => {
    const response = await client
      .post(route('auth.login.store'))
      .json({})
      .withCsrfToken()
      .withInertia()

    response.assertStatus(200)
    response.assertInertiaPropsContains({
      errors: {
        email: 'The email field must be defined',
        password: 'The password field must be defined',
      },
    })
  })
})

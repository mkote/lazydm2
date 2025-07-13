import { UserFactory } from '#database/factories/user_factory'

import User from '#models/user'
import testUtils from '@adonisjs/core/services/test_utils'
import { test } from '@japa/runner'

test.group('registration', (group) => {
  group.each.setup(() => testUtils.db().truncate())

  test('register user successfully', async ({ client, assert, route }) => {
    const registrationFormData = {
      email: 'my@example.com',
      username: 'myusername',
      password: 'password!',
      password_confirmation: 'password!',
    }

    const response = await client
      .post(route('auth.register.store'))
      .json(registrationFormData)
      .withCsrfToken()
      .withInertia()

    response.assertRedirectsTo('/')
    response.assertStatus(200)

    const user = await User.findBy('email', registrationFormData.email)
    assert.isNotNull(user)
    assert.equal(user?.username, registrationFormData.username)
  })

  test('when username taken then validation error', async ({ client, assert, route }) => {
    const existingUser = await UserFactory.create()

    const registrationFormData = {
      email: 'my@example.com',
      username: existingUser.username,
      password: 'password!',
      password_confirmation: 'password!',
    }

    const response = await client
      .post(route('auth.register.store'))
      .json(registrationFormData)
      .withInertia()
      .withCsrfToken()

    response.assertStatus(200)
    response.assertInertiaPropsContains({
      errors: { username: 'The username has already been taken' },
    })

    const user = await User.findBy('email', registrationFormData.email)
    assert.isNull(user)
  })

  test('when email taken then validation error', async ({ client, assert, route }) => {
    const existingUser = await UserFactory.create()

    const registrationFormData = {
      email: existingUser.email,
      username: 'myusername',
      password: 'password!',
      password_confirmation: 'password!',
    }

    const response = await client
      .post(route('auth.register.store'))
      .json(registrationFormData)
      .withInertia()
      .withCsrfToken()

    response.assertStatus(200)
    response.assertInertiaPropsContains({ errors: { email: 'The email has already been taken' } })

    const user = await User.findBy('username', registrationFormData.username)
    assert.isNull(user)
  })

  test('register with missing fields shows validation errors', async ({
    client,
    assert,
    route,
  }) => {
    const response = await client
      .post(route('auth.register.store'))
      .json({})
      .withCsrfToken()
      .withInertia()

    response.assertStatus(200)
    response.assertInertiaPropsContains({
      errors: {
        email: 'The email field must be defined',
        username: 'The username field must be defined',
        password: 'The password field must be defined',
      },
    })
  })

  test('register with mismatched password confirmation shows validation error', async ({
    client,
    assert,
    route,
  }) => {
    const registrationFormData = {
      email: 'test@example.com',
      username: 'testuser',
      password: 'password!',
      password_confirmation: 'differentpassword',
    }

    const response = await client
      .post(route('auth.register.store'))
      .json(registrationFormData)
      .withCsrfToken()
      .withInertia()

    response.assertStatus(200)
    response.assertInertiaPropsContains({
      errors: {
        password_confirmation:
          'The password_confirmation field and password field must be the same',
      },
    })

    const user = await User.findBy('email', registrationFormData.email)
    assert.isNull(user)
  })

  test('register with invalid email format shows validation error', async ({
    client,
    assert,
    route,
  }) => {
    const registrationFormData = {
      email: 'invalid-email',
      username: 'testuser',
      password: 'password!',
      password_confirmation: 'password!',
    }

    const response = await client
      .post(route('auth.register.store'))
      .json(registrationFormData)
      .withCsrfToken()
      .withInertia()

    response.assertStatus(200)
    response.assertInertiaPropsContains({
      errors: {
        email: 'The email field must be a valid email address',
      },
    })

    const user = await User.findBy('username', registrationFormData.username)
    assert.isNull(user)
  })
})

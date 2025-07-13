import { UserFactory } from '#database/factories/user_factory'

import User from '#models/user'
import testUtils from '@adonisjs/core/services/test_utils'
import { test } from '@japa/runner'

test.group('registration store', (group) => {
  group.each.setup(() => testUtils.db().truncate())

  test('register user', async ({ client, assert, route }) => {
    const registrationFormData = {
      email: "my@example.com",
      username: "myusername",
      password: "password!",
      password_confirmation: "password!"
    }

    const response = await client.post(route('auth.register.store'))
      .json(registrationFormData)
      .withCsrfToken()
      .withInertia()

    response.assertRedirectsTo('/')
    response.assertStatus(200)

    const user = await User.findBy('email', registrationFormData.email)
    assert.isNotNull(user)

  })

  test('when username taken then validation error', async ({ client, assert, route }) => {
    const existingUser = await UserFactory.create()

    const registrationFormData = {
      email: "my@example.com",
      username: existingUser.username,
      password: "password!",
      password_confirmation: "password!"
    }

    const response = await client.post(route('auth.register.store'))
      .json(registrationFormData)
      .withInertia()
      .withCsrfToken()

    response.assertStatus(200)
    response.assertInertiaPropsContains({ errors: { username: 'The username has already been taken' }})


    const user = await User.findBy('email', registrationFormData.email)
    assert.isNull(user)
  })

  test('when email taken then validation error', async ({ client, assert, route }) => {
    const existingUser = await UserFactory.create()

    const registrationFormData = {
      email: existingUser.email,
      username: 'myusername',
      password: "password!",
      password_confirmation: "password!"
    }

    const response = await client.post(route('auth.register.store'))
      .json(registrationFormData)
      .withInertia()
      .withCsrfToken()

    response.assertStatus(200)
    response.assertInertiaPropsContains({ errors: { email: 'The email has already been taken' }})


    const user = await User.findBy('username', registrationFormData.username)
    assert.isNull(user)
  })
})

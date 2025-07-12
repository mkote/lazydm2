import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'
import { registerValidator, loginValidator } from '#validators/auth'
import router from '@adonisjs/core/services/router'

export default class AuthController {
  async showLogin({ inertia }: HttpContext) {
    return inertia.render('auth/login', {
      routes: {
        login: router.builder().make('auth.login.store'),
        register: router.builder().make('auth.register'),
      },
    })
  }

  async showRegister({ inertia }: HttpContext) {
    return inertia.render('auth/register', {
      routes: {
        register: router.builder().make('auth.register.store'),
        login: router.builder().make('auth.login'),
      },
    })
  }

  async register({ request, auth, response, session }: HttpContext) {
    try {
      const data = await request.validateUsing(registerValidator)

      const user = await User.create({
        email: data.email,
        username: data.username,
        password: data.password,
      })

      await auth.use('web').login(user)
      session.flash('success', 'Registration successful! Welcome to LazyDM.')

      return response.redirect().toRoute('home')
    } catch (error) {
      if (error.messages) {
        session.flash('errors', error.messages)
      } else {
        session.flash('errors', { general: ['Registration failed. Please try again.'] })
      }
      return response.redirect().back()
    }
  }

  async login({ request, auth, response, session }: HttpContext) {
    try {
      const { email, password } = await request.validateUsing(loginValidator)
      const user = await User.verifyCredentials(email, password)
      await auth.use('web').login(user)

      session.flash('success', `Welcome back, ${user.username}!`)
      return response.redirect().toRoute('home')
    } catch (error) {
      if (error.messages) {
        session.flash('errors', error.messages)
      } else {
        session.flash('errors', { general: ['Invalid credentials'] })
      }
      return response.redirect().back()
    }
  }

  async logout({ auth, response, session }: HttpContext) {
    await auth.use('web').logout()
    session.flash('success', 'You have been logged out successfully.')
    return response.redirect().toRoute('auth.login')
  }
}

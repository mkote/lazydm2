import { HttpContext } from '@adonisjs/core/http'
import router from '@adonisjs/core/services/router'

export default class HomeController {
  public async show({ inertia }: HttpContext) {
    return inertia.render('home', {
      greeting: 'Hello, world!',
      routes: {
        login: router.builder().make('auth.login'),
        register: router.builder().make('auth.register'),
        logout: router.builder().make('logout'),
      },
    })
  }
}

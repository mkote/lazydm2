/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
const HomeController = () => import('#controllers/home_controller')
const AuthController = () => import('#controllers/auth_controller')
const CampaignsController = () => import('#controllers/campaigns_controller')

router.get('/', [HomeController, 'show']).as('home')

// Authentication routes
router
  .group(() => {
    router.get('/login', [AuthController, 'showLogin']).as('login')
    router.get('/register', [AuthController, 'showRegister']).as('register')
    router.post('/login', [AuthController, 'login']).as('login.store')
    router.post('/register', [AuthController, 'register']).as('register.store')
  })
  .prefix('/auth')
  .as('auth')

router.post('/logout', [AuthController, 'logout']).as('logout')

// Campaign routes (protected)
router
  .resource('campaigns', CampaignsController)
  .only(['index', 'create', 'store', 'show'])
  .use('*', middleware.auth())

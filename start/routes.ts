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
const GameSessionsController = () => import('#controllers/game_sessions_controller')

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

// Game session routes (protected)
router
  .group(() => {
    router.post('/campaigns/:campaignId/sessions', [GameSessionsController, 'store']).as('store')
    router.get('/sessions/:id/edit', [GameSessionsController, 'edit']).as('edit')
    router.put('/sessions/:id', [GameSessionsController, 'update']).as('update')
  })
  .as('game_sessions')
  .use(middleware.auth())

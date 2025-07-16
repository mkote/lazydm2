import type { HttpContext } from '@adonisjs/core/http'
import router from '@adonisjs/core/services/router'
import Campaign from '#models/campaign'
import campaignValidator from '#validators/campaign'

export default class CampaignsController {
  /**
   * Display a list of resource
   */
  async index({ auth, inertia }: HttpContext) {
    const campaigns = await Campaign.query().where('user_id', auth.user!.id)

    return inertia.render('campaigns/index', {
      campaigns: campaigns.map((campaign) => campaign.serialize()),
      routes: {
        new: router.builder().make('campaigns.create'),
      },
    })
  }

  /**
   * Display form to create a new record
   */
  async create({ inertia }: HttpContext) {
    return inertia.render('campaigns/new', {
      routes: {
        store: router.builder().make('campaigns.store'),
        index: router.builder().make('campaigns.index'),
      },
    })
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, auth, response, session }: HttpContext) {
    const data = await request.validateUsing(campaignValidator)

    await Campaign.create({
      ...data,
      userId: auth.user!.id,
    })

    session.flash('success', 'Campaign created successfully!')
    return response.redirect().toRoute('campaigns.index')
  }

  /**
   * Show individual record
   */
  async show({ params, auth, inertia }: HttpContext) {
    const campaign = await Campaign.getWithGameSessions(params.id, auth.user!.id)

    const sessions = campaign.gameSessions.map((session) => ({
      id: session.id,
      title: session.title,
      sessionNumber: session.sessionNumber,
      summary: session.summary,
      artwork: session.artwork,
      edit_url: router.builder().params({ id: session.id }).make('game_sessions.edit')
    }))

    return inertia.render('campaigns/show', {
      campaign: campaign.serialize(),
      sessions,
      routes: {
        index: router.builder().make('campaigns.index'),
        createSession: router
          .builder()
          .params({ campaignId: campaign.id })
          .make('game_sessions.store'),
      },
    })
  }

  /**
   * Edit individual record
   */
  async edit({}: HttpContext) {
    // For future implementation
  }

  /**
   * Handle form submission for the edit action
   */
  async update({}: HttpContext) {
    // For future implementation
  }

  /**
   * Delete record
   */
  async destroy({}: HttpContext) {
    // For future implementation
  }
}

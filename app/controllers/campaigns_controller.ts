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

    const campaign = await Campaign.create({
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
    const campaign = await Campaign.query()
      .where('id', params.id)
      .where('user_id', auth.user!.id)
      .firstOrFail()

    // Mock session data for frontend iteration
    const mockSessions = [
      {
        id: 1,
        title: 'The Goblin Ambush',
        sessionNumber: 1,
        date: '2024-01-15T19:00:00Z',
        duration: 180, // minutes
        status: 'completed',
        summary: 'The party encountered a goblin ambush on the road to Phandalin. After a fierce battle, they rescued a merchant and learned about the missing dwarf.',
        playerCount: 4,
        experience: 300,
        artwork: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=200&fit=crop',
      },
      {
        id: 2,
        title: 'Exploring the Hideout',
        sessionNumber: 2,
        date: '2024-01-22T19:00:00Z',
        duration: 210,
        status: 'completed',
        summary: 'The party infiltrated the goblin hideout, discovered secret passages, and rescued the captured dwarf. They also found a mysterious map.',
        playerCount: 4,
        experience: 450,
        artwork: null,
      },
      {
        id: 3,
        title: 'The Town of Phandalin',
        sessionNumber: 3,
        date: '2024-01-29T19:00:00Z',
        duration: 195,
        status: 'completed',
        summary: 'Arriving in Phandalin, the party met various townspeople, learned about local troubles, and investigated the Redbrands gang.',
        playerCount: 5,
        experience: 250,
        artwork: 'https://images.unsplash.com/photo-1515814472071-4d632dbc5d4a?w=400&h=200&fit=crop',
      },
      {
        id: 4,
        title: 'Confronting the Redbrands',
        sessionNumber: 4,
        date: '2024-02-05T19:00:00Z',
        duration: 0,
        status: 'planned',
        summary: '',
        playerCount: 4,
        experience: 0,
        artwork: null,
      },
    ]

    // Mock opening text for the campaign
    const campaignWithOpening = {
      ...campaign.serialize(),
      opening: "The quiet village of Phandalin has been plagued by mysterious disappearances and strange happenings. As seasoned adventurers, you've been called upon to investigate these disturbances and restore peace to the region. Your journey begins on the dusty road leading into town, where danger lurks around every corner and ancient secrets wait to be uncovered."
    }

    return inertia.render('campaigns/show', {
      campaign: campaignWithOpening,
      sessions: mockSessions,
      routes: {
        index: '/campaigns',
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

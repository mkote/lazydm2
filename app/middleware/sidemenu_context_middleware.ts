import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'
import router from '@adonisjs/core/services/router'
import Campaign from '#models/campaign'

export default class SidemenuContextMiddleware {
  async handle({ inertia, auth }: HttpContext, next: NextFn) {
    // Try to check authentication and get user
    let user = null
    try {
      await auth.check()
      user = auth.user
    } catch (error) {
      // Auth failed, skip middleware
    }

    if (!user) {
      return next()
    }

    // Fetch user's campaigns from database
    const campaigns = await Campaign.query().where('user_id', user.id)

    const mappedCampaigns = campaigns.map((campaign) => ({
      id: campaign.id,
      name: campaign.name,
      url: router.builder().params({ id: campaign.id }).make('campaigns.show'),
    }))

    const data = {
      campaigns: mappedCampaigns,
      navMain: [
        {
          title: 'Sessions',
          url: '#',
          isActive: true,
        },
        {
          title: 'World & Locations',
          url: '#',
        },
        {
          title: 'Characters & NPCs',
          url: '#',
        },
        {
          title: 'Secrets & Clues',
          url: '#',
        },
        {
          title: 'Monsters',
          url: '#',
        },
        {
          title: 'Magic Items',
          url: '#',
        },
      ],
    }

    inertia.share({
      sidemenu: data,
    })

    return next()
  }
}

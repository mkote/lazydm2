import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

export default class SidemenuContextMiddleware {
  async handle({ inertia, auth }: HttpContext, next: NextFn) {
    // Check if the user is authenticated
    // If not, we can skip adding sidemenu items
    const isAuthenticated = auth?.isAuthenticated
    if (isAuthenticated === false) {
      return next()
    }

    const data = {
      campaigns: [
        {
          id: 1,
          name: 'Curse of the Black Pearl',
          url: '#',
        },
        {
          id: 2,
          name: 'Freeze Force Five',
          url: '#',
        },
      ],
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

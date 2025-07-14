import type { HttpContext } from '@adonisjs/core/http'
import { gameSessionValidator } from '#validators/game_session'
import GameSession from '#models/game_session'
import Campaign from '#models/campaign'
import router from '@adonisjs/core/services/router'

export default class GameSessionsController {
  async store({ request, response, auth, session }: HttpContext) {
    const user = auth.getUserOrFail()
    const campaignId = request.param('campaignId')

    // Verify the campaign belongs to the authenticated user
    const campaign = await Campaign.query()
      .where('id', campaignId)
      .where('user_id', user.id)
      .firstOrFail()

    // Get the next session number
    const lastSession = await GameSession.query()
      .where('campaign_id', campaignId)
      .orderBy('session_number', 'desc')
      .first()

    const nextSessionNumber = lastSession ? lastSession.sessionNumber + 1 : 1

    // Create the new session
    const gameSession = await GameSession.create({
      title: `Session ${nextSessionNumber}`,
      sessionNumber: nextSessionNumber,
      campaignId: campaign.id,
    })

    session.flash('success', 'Session created successfully!')

    // Redirect to the edit page
    return response.redirect().toRoute('game_sessions.edit', { id: gameSession.id })
  }

  async edit({ request, auth, inertia }: HttpContext) {
    const user = auth.getUserOrFail()
    const sessionId = request.param('id')

    // Load the session with its campaign to verify ownership
    const gameSession = await GameSession.query()
      .where('id', sessionId)
      .preload('campaign', (query) => {
        query.where('user_id', user.id)
      })
      .firstOrFail()

    // Generate routes for the frontend
    const routes = {
      update: router.builder().params({ id: gameSession.id }).make('game_sessions.update'),
      campaign: router.builder().params({ id: gameSession.campaignId }).make('campaigns.show'),
    }

    return inertia.render('sessions/edit', {
      session: gameSession.serialize(),
      routes,
    })
  }

  async update({ request, response, auth, session }: HttpContext) {
    const user = auth.getUserOrFail()
    const sessionId = request.param('id')

    // Load the session with its campaign to verify ownership
    const gameSession = await GameSession.query()
      .where('id', sessionId)
      .preload('campaign', (query) => {
        query.where('user_id', user.id)
      })
      .firstOrFail()

    // Validate the request data
    const data = await request.validateUsing(gameSessionValidator)

    // Update the session
    await gameSession.merge(data).save()

    session.flash('success', 'Session updated successfully!')

    return response.redirect().toRoute('campaigns.show', { id: gameSession.campaignId })
  }
}

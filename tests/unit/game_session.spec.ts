import { UserFactory } from '#database/factories/user_factory'
import { CampaignFactory } from '#database/factories/campaign_factory'
import { GameSessionFactory } from '#database/factories/game_session_factory'
import GameSession from '#models/game_session'
import testUtils from '@adonisjs/core/services/test_utils'
import { test } from '@japa/runner'

test.group('GameSession model', (group) => {
  group.each.setup(() => testUtils.db().truncate())

  test('can create a game session', async ({ assert }) => {
    const user = await UserFactory.create()
    const campaign = await CampaignFactory.merge({ userId: user.id }).create()

    const gameSession = await GameSessionFactory.merge({
      campaignId: campaign.id,
      title: 'Test Session',
      sessionNumber: 1,
      summary: 'Test summary',
    }).create()

    assert.isNotNull(gameSession)
    assert.equal(gameSession.title, 'Test Session')
    assert.equal(gameSession.sessionNumber, 1)
    assert.equal(gameSession.summary, 'Test summary')
    assert.equal(gameSession.campaignId, campaign.id)
  })

  test('belongs to a campaign', async ({ assert }) => {
    const user = await UserFactory.create()
    const campaign = await CampaignFactory.merge({ userId: user.id }).create()
    const gameSession = await GameSessionFactory.merge({ campaignId: campaign.id }).create()

    await gameSession.load('campaign')

    assert.equal(gameSession.campaign.id, campaign.id)
    assert.equal(gameSession.campaign.name, campaign.name)
  })

  test('can have nullable summary and artwork', async ({ assert }) => {
    const user = await UserFactory.create()
    const campaign = await CampaignFactory.merge({ userId: user.id }).create()

    const gameSession = await GameSessionFactory.merge({
      campaignId: campaign.id,
      summary: null,
      artwork: null,
    }).create()

    assert.isNull(gameSession.summary)
    assert.isNull(gameSession.artwork)
  })

  test('campaign can have multiple game sessions', async ({ assert }) => {
    const user = await UserFactory.create()
    const campaign = await CampaignFactory.merge({ userId: user.id }).create()

    await GameSessionFactory.merge({
      campaignId: campaign.id,
      sessionNumber: 1,
      title: 'Session 1',
    }).create()

    await GameSessionFactory.merge({
      campaignId: campaign.id,
      sessionNumber: 2,
      title: 'Session 2',
    }).create()

    await campaign.load('gameSessions')

    assert.equal(campaign.gameSessions.length, 2)
    assert.equal(campaign.gameSessions[0].title, 'Session 1')
    assert.equal(campaign.gameSessions[1].title, 'Session 2')
  })

  test('game sessions are ordered by session number', async ({ assert }) => {
    const user = await UserFactory.create()
    const campaign = await CampaignFactory.merge({ userId: user.id }).create()

    // Create sessions in reverse order
    await GameSessionFactory.merge({
      campaignId: campaign.id,
      sessionNumber: 3,
      title: 'Third Session',
    }).create()

    await GameSessionFactory.merge({
      campaignId: campaign.id,
      sessionNumber: 1,
      title: 'First Session',
    }).create()

    await GameSessionFactory.merge({
      campaignId: campaign.id,
      sessionNumber: 2,
      title: 'Second Session',
    }).create()

    const gameSessions = await GameSession.query()
      .where('campaignId', campaign.id)
      .orderBy('sessionNumber', 'asc')

    assert.equal(gameSessions.length, 3)
    assert.equal(gameSessions[0].title, 'First Session')
    assert.equal(gameSessions[1].title, 'Second Session')
    assert.equal(gameSessions[2].title, 'Third Session')
  })

  test('deleting campaign cascades to game sessions', async ({ assert }) => {
    const user = await UserFactory.create()
    const campaign = await CampaignFactory.merge({ userId: user.id }).create()

    await GameSessionFactory.merge({ campaignId: campaign.id }).create()
    await GameSessionFactory.merge({ campaignId: campaign.id }).create()

    let gameSessions = await GameSession.query().where('campaignId', campaign.id)
    assert.equal(gameSessions.length, 2)

    await campaign.delete()

    gameSessions = await GameSession.query().where('campaignId', campaign.id)
    assert.equal(gameSessions.length, 0)
  })
})

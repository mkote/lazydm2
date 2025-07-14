import { UserFactory } from '#database/factories/user_factory'
import { CampaignFactory } from '#database/factories/campaign_factory'
import { GameSessionFactory } from '#database/factories/game_session_factory'
import Campaign from '#models/campaign'
import testUtils from '@adonisjs/core/services/test_utils'
import { test } from '@japa/runner'

test.group('Campaign model', (group) => {
  group.each.setup(() => testUtils.db().truncate())

  test('getWithGameSessions returns campaign with sessions ordered by session number', async ({
    assert,
  }) => {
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

    const result = await Campaign.getWithGameSessions(campaign.id, user.id)

    assert.equal(result.id, campaign.id)
    assert.equal(result.name, campaign.name)
    assert.equal(result.gameSessions.length, 3)
    assert.equal(result.gameSessions[0].title, 'First Session')
    assert.equal(result.gameSessions[0].sessionNumber, 1)
    assert.equal(result.gameSessions[1].title, 'Second Session')
    assert.equal(result.gameSessions[1].sessionNumber, 2)
    assert.equal(result.gameSessions[2].title, 'Third Session')
    assert.equal(result.gameSessions[2].sessionNumber, 3)
  })

  test('getWithGameSessions returns campaign with empty sessions array when no sessions exist', async ({
    assert,
  }) => {
    const user = await UserFactory.create()
    const campaign = await CampaignFactory.merge({ userId: user.id }).create()

    const result = await Campaign.getWithGameSessions(campaign.id, user.id)

    assert.equal(result.id, campaign.id)
    assert.equal(result.gameSessions.length, 0)
  })

  test('getWithGameSessions throws error when campaign belongs to different user', async ({
    assert,
  }) => {
    const user1 = await UserFactory.create()
    const user2 = await UserFactory.create()
    const campaign = await CampaignFactory.merge({ userId: user1.id }).create()

    await GameSessionFactory.merge({
      campaignId: campaign.id,
      sessionNumber: 1,
      title: 'Private Session',
    }).create()

    await assert.rejects(async () => {
      await Campaign.getWithGameSessions(campaign.id, user2.id)
    }, 'Row not found')
  })

  test('getWithGameSessions throws error when campaign does not exist', async ({ assert }) => {
    const user = await UserFactory.create()
    const nonExistentCampaignId = 999999

    await assert.rejects(async () => {
      await Campaign.getWithGameSessions(nonExistentCampaignId, user.id)
    }, 'Row not found')
  })

  test('getWithGameSessions includes campaign opening text', async ({ assert }) => {
    const user = await UserFactory.create()
    const campaign = await CampaignFactory.merge({
      userId: user.id,
      opening: 'This is the opening text for the campaign.',
    }).create()

    const result = await Campaign.getWithGameSessions(campaign.id, user.id)

    assert.equal(result.opening, 'This is the opening text for the campaign.')
  })

  test('getWithGameSessions handles null opening text', async ({ assert }) => {
    const user = await UserFactory.create()
    const campaign = await CampaignFactory.merge({
      userId: user.id,
      opening: null,
    }).create()

    const result = await Campaign.getWithGameSessions(campaign.id, user.id)

    assert.isNull(result.opening)
  })
})

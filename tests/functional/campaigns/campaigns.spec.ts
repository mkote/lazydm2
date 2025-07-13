import { UserFactory } from '#database/factories/user_factory'
import { CampaignFactory } from '#database/factories/campaign_factory'
import Campaign from '#models/campaign'
import testUtils from '@adonisjs/core/services/test_utils'
import { test } from '@japa/runner'

test.group('campaigns', (group) => {
  group.each.setup(() => testUtils.db().truncate())

  test('unauthenticated user cannot access campaigns', async ({ client, route }) => {
    const response = await client.get(route('campaigns.index')).withInertia()

    response.assertRedirectsTo('/auth/login')
  })

  test('authenticated user can view campaigns index', async ({ client, route }) => {
    const user = await UserFactory.create()
    await CampaignFactory.merge({ userId: user.id }).create()

    const response = await client.get(route('campaigns.index')).loginAs(user).withInertia()

    response.assertStatus(200)
    response.assertInertiaComponent('campaigns/index')
  })

  test('authenticated user can view campaign creation form', async ({ client, route }) => {
    const user = await UserFactory.create()

    const response = await client.get(route('campaigns.create')).loginAs(user).withInertia()

    response.assertStatus(200)
    response.assertInertiaComponent('campaigns/new')
  })

  test('authenticated user can create campaign successfully', async ({ client, assert, route }) => {
    const user = await UserFactory.create()
    const campaignData = {
      name: 'Test Campaign',
      system: 'dnd5e',
    }

    const response = await client
      .post(route('campaigns.store'))
      .json(campaignData)
      .loginAs(user)
      .withCsrfToken()
      .withInertia()

    response.assertStatus(200)

    const campaign = await Campaign.findBy('name', campaignData.name)
    assert.isNotNull(campaign)
    assert.equal(campaign?.userId, user.id)
    assert.equal(campaign?.system, 'dnd5e')
  })

  test('campaign creation with missing name shows validation error', async ({ client, route }) => {
    const user = await UserFactory.create()

    const response = await client
      .post(route('campaigns.store'))
      .json({ system: 'dnd5e' })
      .loginAs(user)
      .withCsrfToken()
      .withInertia()

    response.assertStatus(200)
    response.assertInertiaPropsContains({
      errors: { name: 'The name field must be defined' },
    })
  })

  test('campaign creation with invalid system shows validation error', async ({
    client,
    route,
  }) => {
    const user = await UserFactory.create()

    const response = await client
      .post(route('campaigns.store'))
      .json({ name: 'Test Campaign', system: 'invalid' })
      .loginAs(user)
      .withCsrfToken()
      .withInertia()

    response.assertStatus(200)
    response.assertInertiaPropsContains({
      errors: { system: 'The selected system is invalid' },
    })
  })

  test('campaign creation with short name shows validation error', async ({ client, route }) => {
    const user = await UserFactory.create()

    const response = await client
      .post(route('campaigns.store'))
      .json({ name: 'A', system: 'dnd5e' })
      .loginAs(user)
      .withCsrfToken()
      .withInertia()

    response.assertStatus(200)
    response.assertInertiaPropsContains({
      errors: { name: 'The name field must have at least 2 characters' },
    })
  })

  test('user can view their own campaign', async ({ client, route }) => {
    const user = await UserFactory.create()
    const campaign = await CampaignFactory.merge({ userId: user.id }).create()

    const response = await client
      .get(route('campaigns.show', { id: campaign.id }))
      .loginAs(user)
      .withInertia()

    response.assertStatus(200)
    response.assertInertiaComponent('campaigns/show')
    response.assertInertiaPropsContains({
      campaign: {
        id: campaign.id,
        name: campaign.name,
        system: campaign.system,
      },
    })
  })

  test('user cannot view another users campaign', async ({ client, route }) => {
    const user1 = await UserFactory.create()
    const user2 = await UserFactory.create()
    const campaign = await CampaignFactory.merge({ userId: user2.id }).create()

    const response = await client
      .get(route('campaigns.show', { id: campaign.id }))
      .loginAs(user1)
      .withInertia()

    response.assertStatus(404)
  })

  test('user can only see their own campaigns in index', async ({ client, route, assert }) => {
    const user1 = await UserFactory.create()
    const user2 = await UserFactory.create()

    await CampaignFactory.merge({
      userId: user1.id,
      name: 'User 1 Campaign',
    }).create()

    await CampaignFactory.merge({
      userId: user2.id,
      name: 'User 2 Campaign',
    }).create()

    const response = await client.get(route('campaigns.index')).loginAs(user1).withInertia()

    response.assertStatus(200)
    response.assertInertiaComponent('campaigns/index')

    // Should only contain user1's campaign
    const props = response.inertiaProps
    assert.equal(props.campaigns.length, 1)
    assert.equal(props.campaigns[0].name, 'User 1 Campaign')
  })
})

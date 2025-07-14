import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { UserFactory } from '#database/factories/user_factory'
import { CampaignFactory } from '#database/factories/campaign_factory'
import { GameSessionFactory } from '#database/factories/game_session_factory'
import User from '#models/user'

export default class extends BaseSeeder {
  async run() {
    // Check if test user already exists, if not create it
    let testUser = await User.findBy('email', 'example@example.com')
    if (!testUser) {
      testUser = await UserFactory.merge({
        username: 'testuser',
        email: 'example@example.com',
        password: 'password!',
      }).create()
    }

    // Create a few additional users for variety
    const additionalUsers = await UserFactory.createMany(2)

    // Check if test user already has campaigns, if not create them
    const existingCampaigns = await testUser.related('campaigns').query()
    let testCampaigns = []
    
    if (existingCampaigns.length === 0) {
      testCampaigns = await CampaignFactory.merge([
        {
          name: 'The Lost Mines of Phandelver',
          system: 'dnd5e',
          opening: 'In the city of Neverwinter, a dwarf named Gundren Rockseeker asked you to bring a wagon load of provisions to the rough-and-tumble settlement of Phandalin, a couple of days travel southeast of the city.',
          userId: testUser.id,
        },
        {
          name: 'Curse of Strahd',
          system: 'dnd5e',
          opening: 'Under raging storm clouds, the vampire Count Strahd von Zarovich stands silhouetted against the ancient walls of Castle Ravenloft.',
          userId: testUser.id,
        },
        {
          name: 'Cyberpunk Red Campaign',
          system: 'cyberpunk',
          opening: 'Welcome to Night City, where corporate power rules and cybernetic enhancement is the norm. The year is 2045, and you are edgerunners on the fringe of society.',
          userId: testUser.id,
        },
      ]).createMany(3)
    } else {
      testCampaigns = existingCampaigns
    }

    // Create campaigns for additional users
    for (const user of additionalUsers) {
      await CampaignFactory.merge({
        userId: user.id,
      }).createMany(2)
    }

    // Create game sessions for the test user's campaigns (only if they don't exist)
    if (testCampaigns.length >= 3) {
      const [lostMines, curseOfStrahd, cyberpunk] = testCampaigns

      // Check if Lost Mines has sessions
      const lostMinesSessions = await lostMines.related('gameSessions').query()
      if (lostMinesSessions.length === 0) {
        await GameSessionFactory.merge([
          {
            title: 'Goblin Ambush',
            sessionNumber: 1,
            summary: 'The party encountered a goblin ambush on the road to Phandalin. They rescued Sildar Hallwinter and learned about Gundren\'s capture.',
            campaignId: lostMines.id,
          },
          {
            title: 'Cragmaw Hideout',
            sessionNumber: 2,
            summary: 'The heroes infiltrated the Cragmaw goblin hideout, rescued the dwarf Gundren, and learned about the mysterious Wave Echo Cave.',
            campaignId: lostMines.id,
          },
          {
            title: 'Arriving in Phandalin',
            sessionNumber: 3,
            summary: 'The party delivered supplies to Phandalin and met various townsfolk. They learned about the Redbrands and their terrorizing of the town.',
            campaignId: lostMines.id,
          },
        ]).createMany(3)
      }

      // Check if Curse of Strahd has sessions
      const curseOfStrahdSessions = await curseOfStrahd.related('gameSessions').query()
      if (curseOfStrahdSessions.length === 0) {
        await GameSessionFactory.merge([
          {
            title: 'Death House',
            sessionNumber: 1,
            summary: 'The adventurers found themselves drawn to a mysterious house in the village of Barovia. What seemed like a simple investigation turned into a nightmare.',
            campaignId: curseOfStrahd.id,
          },
          {
            title: 'Village of Barovia',
            sessionNumber: 2,
            summary: 'The party explored the gloomy village of Barovia and met the mad priest Donavich. They learned about the curse that plagues this land.',
            campaignId: curseOfStrahd.id,
          },
        ]).createMany(2)
      }

      // Check if Cyberpunk has sessions
      const cyberpunkSessions = await cyberpunk.related('gameSessions').query()
      if (cyberpunkSessions.length === 0) {
        await GameSessionFactory.merge([
          {
            title: 'Welcome to Night City',
            sessionNumber: 1,
            summary: 'The crew took their first job from a fixer in Little China. A simple data retrieval turned into a corporate firefight.',
            campaignId: cyberpunk.id,
          },
        ]).create()
      }
    }

    // Add some sessions to other users' campaigns for variety
    for (const user of additionalUsers) {
      const userCampaigns = await user.related('campaigns').query()
      for (const campaign of userCampaigns) {
        await GameSessionFactory.merge({
          campaignId: campaign.id,
        }).createMany(Math.floor(Math.random() * 4) + 1) // 1-4 sessions per campaign
      }
    }
  }
}
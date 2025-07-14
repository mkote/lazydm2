import factory from '@adonisjs/lucid/factories'
import GameSession from '#models/game_session'

export const GameSessionFactory = factory
  .define(GameSession, async ({ faker }) => {
    return {
      title: faker.lorem.sentence({ min: 2, max: 4 }),
      sessionNumber: faker.number.int({ min: 1, max: 20 }),
      summary: faker.lorem.paragraphs(2),
      artwork: faker.helpers.maybe(() => faker.image.url(), { probability: 0.6 }),
    }
  })
  .build()

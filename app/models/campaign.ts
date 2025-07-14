import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo, hasMany } from '@adonisjs/lucid/orm'
import type { BelongsTo, HasMany } from '@adonisjs/lucid/types/relations'
import User from './user.js'
import GameSession from './game_session.js'

export default class Campaign extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare name: string

  @column()
  declare system: string

  @column()
  declare opening: string | null

  @column()
  declare userId: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  @hasMany(() => GameSession)
  declare gameSessions: HasMany<typeof GameSession>

  static async getWithGameSessions(campaignId: number, userId: number) {
    return await this.query()
      .where('id', campaignId)
      .where('user_id', userId)
      .preload('gameSessions', (query) => {
        query.orderBy('session_number', 'asc')
      })
      .firstOrFail()
  }
}

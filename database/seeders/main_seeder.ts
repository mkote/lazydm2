import { BaseSeeder } from '@adonisjs/lucid/seeders'
import app from '@adonisjs/core/services/app'
import TestDatumSeeder from './test_datum_seeder.js'

export default class extends BaseSeeder {
  async run() {
    // Only run test data seeder in development environment
    if (app.inDev) {
      await new TestDatumSeeder().run()
    }
  }
}
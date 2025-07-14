import app from '@adonisjs/core/services/app'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import TestDatumSeeder from '#database/seeders/test_datum_seeder'

// Only run seeder in development mode
if (app.inDev) {
  // Run seeder after a short delay to ensure database is ready
  setTimeout(async () => {
    try {
      await new TestDatumSeeder().run()
      console.log('✅ Development seed data loaded')
    } catch (error) {
      console.warn('⚠️  Failed to load development seed data:', error.message)
    }
  }, 1000)
}
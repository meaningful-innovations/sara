#!/usr/bin/env node

/**
 * Script to delete all saved queries and dashboards for admin2 (userId: 18)
 * 
 * Usage: npm run delete-admin2-data
 */

import { businessPrisma } from '../lib/mysql-prisma'

const ADMIN2_USER_ID = 18

async function deleteAdmin2Data() {
  console.log('🚀 Starting deletion operation...')
  console.log(`📋 Target user ID: ${ADMIN2_USER_ID} (admin2)`)
  console.log('')

  try {
    // Step 1: Count saved queries for admin2
    const queryCount = await businessPrisma.savedQuery.count({
      where: {
        userId: ADMIN2_USER_ID,
      },
    })
    console.log(`📊 Found ${queryCount} saved queries for admin2`)

    // Step 2: Count saved dashboards for admin2
    const dashboardCount = await businessPrisma.savedDashboard.count({
      where: {
        userId: ADMIN2_USER_ID,
      },
    })
    console.log(`📊 Found ${dashboardCount} saved dashboards for admin2`)
    console.log('')

    if (queryCount === 0 && dashboardCount === 0) {
      console.log('⚠️  No data found for admin2. Nothing to delete.')
      return
    }

    // Step 3: Delete saved queries for admin2
    if (queryCount > 0) {
      console.log('🗑️  Deleting saved queries...')
      const deleteQueriesResult = await businessPrisma.savedQuery.deleteMany({
        where: {
          userId: ADMIN2_USER_ID,
        },
      })
      console.log(`✅ Deleted ${deleteQueriesResult.count} saved queries`)
    }

    // Step 4: Delete saved dashboards for admin2
    if (dashboardCount > 0) {
      console.log('🗑️  Deleting saved dashboards...')
      const deleteDashboardsResult = await businessPrisma.savedDashboard.deleteMany({
        where: {
          userId: ADMIN2_USER_ID,
        },
      })
      console.log(`✅ Deleted ${deleteDashboardsResult.count} saved dashboards`)
    }

    console.log('')
    console.log('✨ Deletion completed successfully!')
    console.log('')
    console.log('📊 Summary:')
    console.log(`   - Deleted ${queryCount} saved queries`)
    console.log(`   - Deleted ${dashboardCount} saved dashboards`)
    console.log(`   - All data for user ${ADMIN2_USER_ID} (admin2) has been removed`)

  } catch (error) {
    console.error('❌ Error during deletion:')
    console.error(error)
    process.exit(1)
  } finally {
    await businessPrisma.$disconnect()
  }
}

// Run the deletion
deleteAdmin2Data()
  .then(() => {
    console.log('')
    console.log('✅ Script completed')
    process.exit(0)
  })
  .catch((error) => {
    console.error('❌ Fatal error:')
    console.error(error)
    process.exit(1)
  })



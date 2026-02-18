#!/usr/bin/env node

/**
 * One-time migration script to copy saved queries and dashboards
 * from user 142 (userId: 1) to admin1 (userId: 17) and admin2 (userId: 18)
 * 
 * Usage: npm run copy-user-data
 */

import { businessPrisma } from '../lib/mysql-prisma'

const SOURCE_USER_ID = 1 // user142
const TARGET_USER_IDS = [17, 18] // admin1 and admin2

async function copyUserData() {
  console.log('🚀 Starting data copy operation...')
  console.log(`📋 Source user ID: ${SOURCE_USER_ID}`)
  console.log(`📋 Target user IDs: ${TARGET_USER_IDS.join(', ')}`)
  console.log('')

  try {
    // Step 1: Fetch all saved queries for user 142
    console.log('📊 Fetching saved queries...')
    const savedQueries = await businessPrisma.savedQuery.findMany({
      where: {
        userId: SOURCE_USER_ID,
      },
    })
    console.log(`✅ Found ${savedQueries.length} saved queries`)

    // Step 2: Fetch all saved dashboards for user 142
    console.log('📊 Fetching saved dashboards...')
    const savedDashboards = await businessPrisma.savedDashboard.findMany({
      where: {
        userId: SOURCE_USER_ID,
      },
    })
    console.log(`✅ Found ${savedDashboards.length} saved dashboards`)
    console.log('')

    if (savedQueries.length === 0 && savedDashboards.length === 0) {
      console.log('⚠️  No data found for user 142. Nothing to copy.')
      return
    }

    // Step 3: Copy saved queries to admin users
    if (savedQueries.length > 0) {
      console.log('📝 Copying saved queries...')
      let queriesCopied = 0

      for (const query of savedQueries) {
        for (const targetUserId of TARGET_USER_IDS) {
          await businessPrisma.savedQuery.create({
            data: {
              userId: targetUserId,
              companyId: query.companyId,
              title: query.title,
              queryText: query.queryText,
              sqlText: query.sqlText,
              outputMode: query.outputMode,
              visualConfig: query.visualConfig,
              panelPosition: query.panelPosition,
              resultColumns: query.resultColumns,
              resultData: query.resultData,
              comboPrompt: query.comboPrompt,
              selectedColumns: query.selectedColumns,
              filteredColumns: query.filteredColumns,
              // New timestamps
              createdAt: new Date(),
              updatedAt: new Date(),
            },
          })
          queriesCopied++
        }
      }
      console.log(`✅ Copied ${queriesCopied} query records (${savedQueries.length} queries × ${TARGET_USER_IDS.length} users)`)
    }

    // Step 4: Copy saved dashboards to admin users
    if (savedDashboards.length > 0) {
      console.log('📝 Copying saved dashboards...')
      let dashboardsCopied = 0

      for (const dashboard of savedDashboards) {
        for (const targetUserId of TARGET_USER_IDS) {
          await businessPrisma.savedDashboard.create({
            data: {
              userId: targetUserId,
              companyId: dashboard.companyId,
              title: dashboard.title,
              quadrants: dashboard.quadrants,
              visualizations: dashboard.visualizations,
              sVisualizations: dashboard.sVisualizations,
              topLeftTitle: dashboard.topLeftTitle,
              topRightTitle: dashboard.topRightTitle,
              bottomTitle: dashboard.bottomTitle,
              // New timestamp
              createdAt: new Date(),
            },
          })
          dashboardsCopied++
        }
      }
      console.log(`✅ Copied ${dashboardsCopied} dashboard records (${savedDashboards.length} dashboards × ${TARGET_USER_IDS.length} users)`)
    }

    console.log('')
    console.log('✨ Migration completed successfully!')
    console.log('')
    console.log('📊 Summary:')
    console.log(`   - Saved Queries: ${savedQueries.length} original → ${savedQueries.length * TARGET_USER_IDS.length} copies`)
    console.log(`   - Saved Dashboards: ${savedDashboards.length} original → ${savedDashboards.length * TARGET_USER_IDS.length} copies`)
    console.log(`   - Original data for user ${SOURCE_USER_ID} remains unchanged`)

  } catch (error) {
    console.error('❌ Error during migration:')
    console.error(error)
    process.exit(1)
  } finally {
    await businessPrisma.$disconnect()
  }
}

// Run the migration
copyUserData()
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



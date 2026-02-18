# SARA Application - Simple Testing Guide

## Overview

This document focuses on testing the core features of SARA: Natural Language Queries and Dashboard Management.

## Test Environment

- **URL**: `http://localhost:3000`
- **Database**: Ensure MariaDB/MySQL is connected with test data
- **Browser**: Chrome (latest)

---

## 1. Natural Language Query Testing

### Test Case 1: Basic Donor Query

**Steps:**

1. Navigate to dashboard
2. In query panel, enter: "Show me all donors"
3. Click "Search"

**Expected Results:**

- [ ] SQL is generated and executed
- [ ] Results show in table format
- [ ] Column headers are human-readable (e.g., "Donor Name" not "FULLNAME")
- [ ] Data is sorted in ascending order

### Test Case 2: Gift Amount Query

**Steps:**

1. Enter: "What are the top 10 gifts by amount?"
2. Click "Search"

**Expected Results:**

- [ ] Results show gift amounts in ascending order
- [ ] Column names are readable (e.g., "Gift Amount", "Donor Name")
- [ ] No commas in year values (if years are present)

### Test Case 3: Date Range Query

**Steps:**

1. Enter: "Show donor names and gift amounts from 2023"
2. Click "Search"

**Expected Results:**

- [ ] Results filtered by 2023
- [ ] Year values display without commas
- [ ] Human-readable column names

### Test Case 4: Save Query

**Steps:**

1. Execute any query successfully
2. Click "Save Query"

**Expected Results:**

- [ ] Green ghost indicator appears with success message
- [ ] Query appears in left history panel
- [ ] Query can be loaded by clicking on it

### Test Case 5: Update Saved Query

**Steps:**

1. Load a saved query
2. Modify the question text
3. Click "Search"

**Expected Results:**

- [ ] "Update" button becomes active
- [ ] Clicking "Update" saves changes
- [ ] Ghost indicator shows update success

### Test Case 6: Column Reordering

**Steps:**

1. Load a saved query with table results
2. Drag column headers to reorder them
3. Click "Update"

**Expected Results:**

- [ ] "Update" button becomes active when columns are reordered
- [ ] Column order is saved and persists
- [ ] Reloading query maintains new column order

### Test Case 7: Export to Excel

**Steps:**

1. Execute a query with table results
2. Click "Export to Excel"

**Expected Results:**

- [ ] Excel file downloads with correct data
- [ ] Export button is disabled for chart visualizations

---

## 2. Dashboard Visualization Testing

### Test Case 8: Add Table to Dashboard

**Steps:**

1. Execute a query to get table results
2. Drag the table from query panel to top-left quadrant
3. Verify table appears in dashboard

**Expected Results:**

- [ ] Table appears in selected quadrant
- [ ] "Update" button becomes active
- [ ] Table data is displayed correctly

### Test Case 9: Add Chart to Dashboard

**Steps:**

1. Execute a query and switch to bar chart view
2. Drag chart to top-right quadrant
3. Verify chart appears

**Expected Results:**

- [ ] Chart appears in selected quadrant
- [ ] "Update" button becomes active
- [ ] Chart renders correctly

### Test Case 10: Multiple Visualizations

**Steps:**

1. Add a table to top-left quadrant
2. Add a bar chart to top-right quadrant
3. Add a pie chart to bottom quadrant

**Expected Results:**

- [ ] All three visualizations appear correctly
- [ ] "Update" button remains active
- [ ] Each quadrant shows correct visualization

### Test Case 11: Remove Visualization

**Steps:**

1. Add a visualization to any quadrant
2. Click the "X" button to remove it

**Expected Results:**

- [ ] Visualization is removed from quadrant
- [ ] "Update" button becomes active
- [ ] Quadrant shows placeholder text

### Test Case 12: Save Dashboard

**Steps:**

1. Create dashboard with multiple visualizations
2. Click "Save Dashboard"

**Expected Results:**

- [ ] Green ghost indicator appears
- [ ] Dashboard appears in left history panel
- [ ] Dashboard can be loaded by clicking on it

### Test Case 13: Update Dashboard

**Steps:**

1. Load a saved dashboard
2. Add a new visualization
3. Click "Update"

**Expected Results:**

- [ ] "Update" button becomes active when adding visualization
- [ ] Changes are saved successfully
- [ ] Ghost indicator shows update success

### Test Case 14: Dashboard Titles

**Steps:**

1. Load a saved dashboard
2. Edit the dashboard section title
3. Edit quadrant titles

**Expected Results:**

- [ ] "Update" button becomes active when titles change
- [ ] Title changes are saved
- [ ] Titles persist after reloading

### Test Case 15: Share Dashboard

**Steps:**

1. Load a saved dashboard
2. Click "Share" button
3. Copy the generated link

**Expected Results:**

- [ ] Share dialog opens with encrypted link
- [ ] Link is not a plain dashboard ID
- [ ] Link can be copied successfully

### Test Case 16: Access Shared Dashboard

**Steps:**

1. Open shared dashboard link in new browser window
2. Verify dashboard loads

**Expected Results:**

- [ ] Dashboard loads in read-only mode
- [ ] All visualizations are displayed
- [ ] Share button is available

---

## 3. Error Handling Testing

### Test Case 17: Invalid Query

**Steps:**

1. Enter: "Show me something that doesn't exist"
2. Click "Search"

**Expected Results:**

- [ ] Appropriate error message is displayed
- [ ] Application doesn't crash
- [ ] User can try another query

### Test Case 18: Network Error

**Steps:**

1. Disconnect internet
2. Try to execute a query

**Expected Results:**

- [ ] Error message is displayed
- [ ] Application handles error gracefully
- [ ] User can retry when connection is restored

---

## 4. Performance Testing

### Test Case 19: Large Dataset Query

**Steps:**

1. Execute query that returns many rows
2. Measure response time

**Expected Results:**

- [ ] Query completes within 5 seconds
- [ ] Results are displayed correctly
- [ ] UI remains responsive

### Test Case 20: Multiple Dashboard Operations

**Steps:**

1. Rapidly add/remove visualizations
2. Save/update dashboard multiple times

**Expected Results:**

- [ ] Operations complete successfully
- [ ] No errors or crashes
- [ ] Dashboard state remains consistent

---

## Quick Test Checklist

### Query Features

- [ ] Natural language queries work
- [ ] Human-readable column names
- [ ] Ascending order sorting
- [ ] Year formatting (no commas)
- [ ] Save/update queries
- [ ] Column reordering
- [ ] Excel export

### Dashboard Features

- [ ] Add tables to dashboard
- [ ] Add charts to dashboard
- [ ] Remove visualizations
- [ ] Save dashboard
- [ ] Update dashboard
- [ ] Edit titles
- [ ] Share dashboard
- [ ] Access shared dashboard

### Error Handling

- [ ] Invalid queries handled
- [ ] Network errors handled
- [ ] Performance acceptable

---

## Bug Reporting

**Bug Title**: [Brief description]

**Steps to Reproduce**:

1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected**: [What should happen]
**Actual**: [What actually happened]

**Browser**: [Chrome/Firefox/etc.]
**URL**: [Page where issue occurred]

---

## Test Results

**Tested By**: **\*\*\*\***\_**\*\*\*\***  
**Date**: **\*\*\*\***\_**\*\*\*\***  
**All Tests Pass**: [ ] Yes [ ] No  
**Issues Found**: **\*\*\*\***\_**\*\*\*\***  
**Ready for Deployment**: [ ] Yes [ ] No

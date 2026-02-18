# SARA Application - User Acceptance Testing (UAT) Guide

## Overview

This document provides a comprehensive testing guide for the SARA (SQL Analytics and Reporting Application) to ensure all features work correctly before deployment.

## Test Environment Setup

- **URL**: `http://localhost:3000` (or your deployed URL)
- **Browser**: Chrome, Firefox, Safari, Edge (test on multiple browsers)
- **Database**: Ensure MariaDB/MySQL database is connected and populated with test data

---

## 1. Authentication & Login

### 1.1 Login Page Navigation

**Test Case**: Verify login page accessibility and navigation

- [ ] Navigate to `/login`
- [ ] Verify back button appears and redirects to landing page
- [ ] Verify stylized app features are displayed (6 feature cards with icons)
- [ ] Verify login form is functional

### 1.2 Login Functionality

**Test Case**: Test user authentication

- [ ] Enter valid credentials and click "Login"
- [ ] Verify successful redirect to dashboard
- [ ] Enter invalid credentials and verify error handling
- [ ] Test with empty fields and verify validation

---

## 2. Dashboard - Main Interface

### 2.1 Dashboard Layout

**Test Case**: Verify dashboard layout and panels

- [ ] Verify three-panel layout (Left, Middle, Right)
- [ ] Test panel collapse/expand functionality
- [ ] Verify panel resizing works correctly
- [ ] Test responsive design on different screen sizes

### 2.2 Navigation

**Test Case**: Test dashboard navigation

- [ ] Verify "New Dashboard" button creates fresh dashboard
- [ ] Test switching between edit and read-only modes
- [ ] Verify URL parameters update correctly (`?edit=true`, `?d=ID&edit=true`)

---

## 3. Query Panel - Natural Language to SQL

### 3.1 Natural Language Query Input

**Test Case**: Test natural language query processing

- [ ] Enter: "Show me all donors"
- [ ] Verify SQL generation and execution
- [ ] Enter: "What are the top 10 gifts by amount?"
- [ ] Verify ascending order sorting
- [ ] Enter: "Show donor names and gift amounts from 2023"
- [ ] Verify year formatting (no commas in years)

### 3.2 Query Results Display

**Test Case**: Verify query results presentation

- [ ] Verify human-readable column names (e.g., "Donor Name" not "FULLNAME")
- [ ] Test table view display
- [ ] Test bar chart visualization
- [ ] Test pie chart visualization
- [ ] Verify data sorting in ascending order

### 3.3 Query Actions

**Test Case**: Test query-related actions

- [ ] Test "Search" button functionality
- [ ] Test "Save Query" functionality
- [ ] Test "Export to Excel" (only for table view)
- [ ] Test "Clear" button functionality
- [ ] Verify ghost indicator appears on save/update

---

## 4. Saved Queries Management

### 4.1 Query Saving

**Test Case**: Test saving queries

- [ ] Execute a query and click "Save Query"
- [ ] Verify query appears in history panel
- [ ] Verify saved query includes question, SQL, and results
- [ ] Test saving multiple queries

### 4.2 Query Editing

**Test Case**: Test editing saved queries

- [ ] Click on a saved query to load it
- [ ] Modify the question and verify "Update" button becomes active
- [ ] Test updating the query
- [ ] Verify ghost indicator appears on update

### 4.3 Query Deletion

**Test Case**: Test deleting saved queries

- [ ] Delete a saved query
- [ ] Verify removal from history panel
- [ ] Verify ghost indicator appears on delete

### 4.4 Column Reordering

**Test Case**: Test column reordering in saved queries

- [ ] Load a saved query with table results
- [ ] Reorder columns using drag and drop
- [ ] Verify "Update" button becomes active
- [ ] Save the query and verify column order persists
- [ ] Reload the query and verify column order is maintained

---

## 5. Dashboard Visualization

### 5.1 Adding Visualizations

**Test Case**: Test adding charts/tables to dashboard

- [ ] Execute a query to generate results
- [ ] Drag table/chart from query panel to dashboard quadrants
- [ ] Verify visualization appears in selected quadrant
- [ ] Test adding multiple visualizations
- [ ] Verify "Update" button becomes active when adding

### 5.2 Dashboard Layout

**Test Case**: Test dashboard layout customization

- [ ] Test adding visualizations to all three quadrants (top-left, top-right, bottom)
- [ ] Verify quadrant titles can be edited
- [ ] Test dashboard section title editing
- [ ] Verify layout persists after saving

### 5.3 Removing Visualizations

**Test Case**: Test removing dashboard elements

- [ ] Remove a visualization from a quadrant
- [ ] Verify "Update" button becomes active
- [ ] Test removing multiple visualizations
- [ ] Verify empty quadrants display placeholder text

### 5.4 Dashboard Saving

**Test Case**: Test dashboard persistence

- [ ] Create a dashboard with multiple visualizations
- [ ] Click "Save Dashboard"
- [ ] Verify dashboard appears in history panel
- [ ] Load the saved dashboard and verify all elements are present

### 5.5 Dashboard Updating

**Test Case**: Test dashboard modification

- [ ] Load a saved dashboard
- [ ] Add a new visualization
- [ ] Verify "Update" button becomes active
- [ ] Click "Update" and verify changes are saved
- [ ] Test updating dashboard titles

### 5.6 Dashboard Deletion

**Test Case**: Test dashboard removal

- [ ] Delete a saved dashboard
- [ ] Verify removal from history panel
- [ ] Verify ghost indicator appears

---

## 6. Dashboard Sharing

### 6.1 Share Link Generation

**Test Case**: Test dashboard sharing functionality

- [ ] Load a saved dashboard
- [ ] Click "Share" button
- [ ] Verify share dialog opens with encrypted link
- [ ] Test copying the share link
- [ ] Verify link is encrypted (not plain dashboard ID)

### 6.2 Share Link Access

**Test Case**: Test accessing shared dashboards

- [ ] Open shared dashboard link in new browser/incognito window
- [ ] Verify dashboard loads in read-only mode
- [ ] Verify all visualizations are displayed correctly
- [ ] Verify share button is available in read-only mode

---

## 7. History Panel

### 7.1 Saved Queries Display

**Test Case**: Test saved queries in history panel

- [ ] Verify saved queries appear in left panel
- [ ] Test clicking on saved queries to load them
- [ ] Verify query details are displayed correctly
- [ ] Test query deletion from history panel

### 7.2 Saved Dashboards Display

**Test Case**: Test saved dashboards in history panel

- [ ] Verify saved dashboards appear in left panel
- [ ] Test clicking on saved dashboards to load them
- [ ] Verify dashboard titles are displayed correctly
- [ ] Test dashboard deletion from history panel

---

## 8. Data Export

### 8.1 Excel Export

**Test Case**: Test data export functionality

- [ ] Execute a query with table results
- [ ] Click "Export to Excel"
- [ ] Verify file downloads with correct data
- [ ] Verify export is disabled for chart visualizations
- [ ] Test exporting saved query results

---

## 9. Error Handling

### 9.1 SQL Error Handling

**Test Case**: Test SQL error scenarios

- [ ] Enter invalid natural language query
- [ ] Verify appropriate error message is displayed
- [ ] Test with database connection issues
- [ ] Verify graceful error handling

### 9.2 Network Error Handling

**Test Case**: Test network-related errors

- [ ] Test with slow network connection
- [ ] Test with network disconnection
- [ ] Verify loading states are displayed
- [ ] Verify error recovery

---

## 10. Performance Testing

### 10.1 Query Performance

**Test Case**: Test query execution performance

- [ ] Test with large datasets
- [ ] Verify reasonable response times (< 5 seconds)
- [ ] Test concurrent query execution
- [ ] Verify memory usage is reasonable

### 10.2 Dashboard Performance

**Test Case**: Test dashboard rendering performance

- [ ] Test dashboard with many visualizations
- [ ] Verify smooth drag and drop operations
- [ ] Test dashboard loading times
- [ ] Verify responsive UI during operations

---

## 11. Cross-Browser Compatibility

### 11.1 Browser Testing

**Test Case**: Test application across different browsers

- [ ] Test on Chrome (latest version)
- [ ] Test on Firefox (latest version)
- [ ] Test on Safari (latest version)
- [ ] Test on Edge (latest version)
- [ ] Verify consistent functionality across all browsers

---

## 12. Mobile Responsiveness

### 12.1 Mobile Testing

**Test Case**: Test mobile device compatibility

- [ ] Test on mobile devices (iOS/Android)
- [ ] Verify responsive design works correctly
- [ ] Test touch interactions (if applicable)
- [ ] Verify readable text and usable interface

---

## 13. Security Testing

### 13.1 Authentication Security

**Test Case**: Test authentication security

- [ ] Test session management
- [ ] Verify logout functionality
- [ ] Test unauthorized access attempts
- [ ] Verify secure transmission of credentials

### 13.2 Data Security

**Test Case**: Test data security measures

- [ ] Verify SQL injection prevention
- [ ] Test XSS protection
- [ ] Verify encrypted share links
- [ ] Test data access controls

---

## 14. Accessibility Testing

### 14.1 Accessibility Compliance

**Test Case**: Test accessibility features

- [ ] Test keyboard navigation
- [ ] Verify screen reader compatibility
- [ ] Test color contrast ratios
- [ ] Verify focus indicators are visible

---

## Test Execution Checklist

### Pre-Testing Setup

- [ ] Database is populated with test data
- [ ] All dependencies are installed
- [ ] Application is running without errors
- [ ] Test environment is properly configured

### Test Execution

- [ ] Execute all test cases systematically
- [ ] Document any bugs or issues found
- [ ] Verify fixes for identified issues
- [ ] Re-test after bug fixes

### Post-Testing

- [ ] Compile test results
- [ ] Document any remaining issues
- [ ] Verify all critical functionality works
- [ ] Prepare deployment readiness report

---

## Bug Reporting Template

When reporting bugs, include the following information:

```
**Bug Title**: [Brief description]

**Severity**: [Critical/High/Medium/Low]

**Steps to Reproduce**:
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected Result**: [What should happen]

**Actual Result**: [What actually happened]

**Environment**:
- Browser: [Browser and version]
- OS: [Operating system]
- URL: [Page where bug occurred]

**Screenshots**: [If applicable]

**Additional Notes**: [Any other relevant information]
```

---

## Sign-off Criteria

The application is ready for deployment when:

- [ ] All critical test cases pass
- [ ] No high-severity bugs remain open
- [ ] Performance meets acceptable standards
- [ ] Security testing passes
- [ ] Cross-browser compatibility verified
- [ ] Mobile responsiveness confirmed

**Tested By**: ********\_********  
**Date**: ********\_********  
**Approved By**: ********\_********  
**Date**: ********\_********

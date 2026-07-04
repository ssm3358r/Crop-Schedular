export const notificationStats = [
  { id: 'total', title: 'Total Notifications', value: '24', percentage: '+12%', trend: 'up' },
  { id: 'sent', title: 'Sent Today', value: '8', percentage: '+4%', trend: 'up' },
  { id: 'scheduled', title: 'Scheduled', value: '6', percentage: '+2%', trend: 'up' },
  { id: 'draft', title: 'Draft', value: '4', percentage: '-1%', trend: 'down' },
]

export const notificationData = [
  {
    id: 1,
    title: 'Heavy Rain Expected Tomorrow',
    category: 'Weather Alert',
    audience: 'All Farmers',
    sentDate: 'Jul 03, 2026',
    status: 'Sent',
    priority: 'Critical',
  },
  {
    id: 2,
    title: 'New Bio Fertilizer Available',
    category: 'Product Update',
    audience: 'Cotton Farmers',
    sentDate: 'Jul 02, 2026',
    status: 'Sent',
    priority: 'High',
  },
  {
    id: 3,
    title: 'Farmer Training Camp',
    category: 'Training Program',
    audience: 'By District',
    sentDate: 'Jul 01, 2026',
    status: 'Scheduled',
    priority: 'Medium',
  },
  {
    id: 4,
    title: 'Cotton Pest Alert',
    category: 'Crop Advisory',
    audience: 'Cotton Farmers',
    sentDate: 'Jun 30, 2026',
    status: 'Draft',
    priority: 'High',
  },
  {
    id: 5,
    title: 'Irrigation Advisory',
    category: 'Crop Advisory',
    audience: 'By State',
    sentDate: 'Jun 28, 2026',
    status: 'Sent',
    priority: 'Medium',
  },
  {
    id: 6,
    title: 'Government Subsidy Scheme',
    category: 'Government Scheme',
    audience: 'By Preferred Language',
    sentDate: 'Jun 25, 2026',
    status: 'Sent',
    priority: 'High',
  },
  {
    id: 7,
    title: 'Happy Independence Day',
    category: 'Festival Greeting',
    audience: 'All Farmers',
    sentDate: 'Jun 22, 2026',
    status: 'Sent',
    priority: 'Low',
  },
  {
    id: 8,
    title: 'Organic Farming Workshop',
    category: 'Training Program',
    audience: 'By Village',
    sentDate: 'Jun 20, 2026',
    status: 'Scheduled',
    priority: 'Medium',
  },
]

export const notificationCategories = [
  'General Information',
  'Weather Alert',
  'Product Update',
  'Crop Advisory',
  'Government Scheme',
  'Training Program',
  'Festival Greeting',
  'Emergency Alert',
]

export const notificationPriorities = ['Low', 'Medium', 'High', 'Critical']
export const notificationAudienceOptions = [
  'All Farmers',
  'Cotton Farmers',
  'Chilli Farmers',
  'By State',
  'By District',
  'By Village',
  'By Preferred Language',
  'By Registration Date',
]

export const notificationTypes = ['Instant', 'Scheduled', 'Draft']

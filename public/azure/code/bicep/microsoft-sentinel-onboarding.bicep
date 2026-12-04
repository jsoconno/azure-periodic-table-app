@description('Full resource ID of the existing Microsoft.SecurityInsights/onboardingStates resource.')
param resourceId string

output resourceName string = reference(resourceId, '2025-09-01', 'Full').name

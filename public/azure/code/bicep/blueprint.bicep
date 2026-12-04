@description('Full resource ID of the existing Microsoft.Blueprint/blueprints resource.')
param resourceId string

output name string = reference(resourceId, '2018-11-01-preview', 'Full').name

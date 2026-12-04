@description('Full resource ID of the existing Microsoft.Subscription/aliases resource.')
param resourceId string

output name string = reference(resourceId, '2021-10-01', 'Full').name

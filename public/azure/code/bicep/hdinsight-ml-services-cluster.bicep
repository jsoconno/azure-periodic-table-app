@description('Full resource ID of the existing Microsoft.HDInsight/clusters resource.')
param resourceId string

output name string = reference(resourceId, '2021-06-01', 'Full').name

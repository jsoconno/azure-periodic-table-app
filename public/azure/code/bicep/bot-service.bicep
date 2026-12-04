@description('Full resource ID of the existing Microsoft.BotService/botServices resource.')
param resourceId string

output name string = reference(resourceId, '2022-09-15', 'Full').name

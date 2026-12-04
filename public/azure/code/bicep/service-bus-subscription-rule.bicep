param name string
@description('Slash-separated names of the parent resources in this resource group.')
param parentName string

resource example 'Microsoft.ServiceBus/namespaces/topics/subscriptions/rules@2026-01-01' = {
  name: '${parentName}/${name}'
  properties: {
    filterType: 'SqlFilter'
    sqlFilter: {
      sqlExpression: 'priority = \'high\''
    }
  }
}

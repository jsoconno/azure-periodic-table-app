resource symbolicname 'Microsoft.PowerBIDedicated/capacities@2021-01-01' = {
  location: 'string'
  name: 'string'
  properties: {
    administration: {
      members: [
        'string'
      ]
    }
    mode: 'string'
  }
  sku: {
    capacity: int
    name: 'string'
    tier: 'string'
  }
  tags: {
    {customized property}: 'string'
  }
}

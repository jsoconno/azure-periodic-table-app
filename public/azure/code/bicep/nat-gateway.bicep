resource symbolicname 'Microsoft.Network/natGateways@2026-05-01' = {
  location: 'string'
  name: 'string'
  properties: {
    idleTimeoutInMinutes: int
    nat64: 'string'
    publicIpAddresses: [
      {
        id: 'string'
      }
    ]
    publicIpAddressesV6: [
      {
        id: 'string'
      }
    ]
    publicIpPrefixes: [
      {
        id: 'string'
      }
    ]
    publicIpPrefixesV6: [
      {
        id: 'string'
      }
    ]
    serviceGateway: {
      id: 'string'
    }
    sourceVirtualNetwork: {
      id: 'string'
    }
  }
  sku: {
    name: 'string'
  }
  tags: {
    {customized property}: 'string'
  }
  zones: [
    'string'
  ]
}

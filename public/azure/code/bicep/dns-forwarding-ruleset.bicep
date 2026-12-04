param location string
param name string
param outboundEndpointId string

resource example 'Microsoft.Network/dnsForwardingRulesets@2025-05-01' = {
  name: name
  location: location
  properties: {
    dnsResolverOutboundEndpoints: [
      {
        id: outboundEndpointId
      }
    ]
  }
}

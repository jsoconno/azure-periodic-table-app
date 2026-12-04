param environmentId string
param image string
param location string
param name string

resource example 'Microsoft.App/jobs@2026-07-01' = {
  name: name
  location: location
  properties: {
    environmentId: environmentId
    configuration: {
      triggerType: 'Manual'
      replicaTimeout: 300
      replicaRetryLimit: 1
      manualTriggerConfig: {
        parallelism: 1
        replicaCompletionCount: 1
      }
    }
    template: {
      containers: [
        {
          name: 'worker'
          image: image
          resources: {
            cpu: 1
            memory: '2Gi'
          }
        }
      ]
    }
  }
}

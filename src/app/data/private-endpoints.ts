import mappings from './private-endpoint-dns.json' with { type: 'json' };
import type { Item } from './azure';

type DnsRecord = { product?: string; groups: string[]; zones: string[]; forwarders: string[] };
type CloudMappings = Record<string, DnsRecord[]>;
const dnsByType: Record<string, CloudMappings> = {
  ...mappings,
  // The Notification Hubs preview publishes DNS in its own networking guide.
  'microsoft.notificationhubs/namespaces': {
    Commercial: [{
      groups: ['namespace'],
      zones: ['privatelink.servicebus.windows.net', 'privatelink.notificationhub.windows.net'],
      forwarders: [],
    }],
  },
};

const relatedTargets: Record<string, { type: string; groups?: string[] }> = {
  'notification-hubs': { type: 'Microsoft.NotificationHubs/namespaces' },
  'microsoft-sentinel-onboarding': { type: 'Microsoft.Insights/privateLinkScopes' },
  'synapse-analytics-spark-pool': { type: 'Microsoft.Synapse/workspaces', groups: ['Dev'] },
  'aks-node-pool': { type: 'Microsoft.ContainerService/managedClusters' },
  'app-insights': { type: 'Microsoft.Insights/privateLinkScopes' },
  'arc-enabled-kubernetes-cluster': { type: 'Microsoft.HybridCompute/privateLinkScopes' },
  'azure-container-apps-sandboxes': { type: 'Microsoft.App/managedEnvironments' },
  'arc-enabled-server': { type: 'Microsoft.HybridCompute/privateLinkScopes' },
  'azure-files-share': { type: 'Microsoft.Storage/storageAccounts', groups: ['file', 'file_secondary'] },
  'blob-container': { type: 'Microsoft.Storage/storageAccounts', groups: ['blob', 'blob_secondary'] },
  'container-app': { type: 'Microsoft.App/managedEnvironments' },
  'cosmos-db-for-nosql-container': { type: 'Microsoft.DocumentDB/databaseAccounts', groups: ['Sql'] },
  'cosmos-db-for-nosql-database': { type: 'Microsoft.DocumentDB/databaseAccounts', groups: ['Sql'] },
  'data-collection-endpoint': { type: 'Microsoft.Insights/privateLinkScopes' },
  'data-explorer-cluster-database': { type: 'Microsoft.Kusto/clusters' },
  'event-hub': { type: 'Microsoft.EventHub/namespaces' },
  'event-hubs-consumer-group': { type: 'Microsoft.EventHub/namespaces' },
  'log-analytics-workspace': { type: 'Microsoft.Insights/privateLinkScopes' },
  'managed-disk-data': { type: 'Microsoft.Compute/diskAccesses' },
  'managed-disk-os': { type: 'Microsoft.Compute/diskAccesses' },
  'microsoft-fabric': { type: 'Microsoft.Fabric/privateLinkServicesForFabric' },
  'microsoft-foundry-project': { type: 'Microsoft.CognitiveServices/accounts' },
  'mysql-database': { type: 'Microsoft.DBforMySQL/flexibleServers' },
  'postgresql-database': { type: 'Microsoft.DBforPostgreSQL/flexibleServers' },
  'provisioning-services-certificate': { type: 'Microsoft.Devices/provisioningServices' },
  'service-bus-queue': { type: 'Microsoft.ServiceBus/namespaces' },
  'service-bus-subscription-rule': { type: 'Microsoft.ServiceBus/namespaces' },
  'service-bus-topic': { type: 'Microsoft.ServiceBus/namespaces' },
  'service-bus-topic-subscription': { type: 'Microsoft.ServiceBus/namespaces' },
  'snapshot': { type: 'Microsoft.Compute/diskAccesses' },
  'sql-database': { type: 'Microsoft.Sql/servers' },
  'sql-elastic-pool': { type: 'Microsoft.Sql/servers' },
  'storage-queue': { type: 'Microsoft.Storage/storageAccounts', groups: ['queue', 'queue_secondary'] },
  'storage-table': { type: 'Microsoft.Storage/storageAccounts', groups: ['table', 'table_secondary'] },
  'synapse-analytics-sql-dedicated-pool': { type: 'Microsoft.Synapse/workspaces', groups: ['Sql'] },
};

type Guidance = { text: string; url: string };
const frontDoorOrigin: Guidance = {
  text: 'Premium profiles can connect privately to supported origins. Approve the connection on the origin. Clients continue to reach the public Front Door endpoint.',
  url: 'https://learn.microsoft.com/en-us/azure/frontdoor/private-link',
};

const guidance: Record<string, Guidance> = {
  'azure-container-apps-sandboxes': {
    text: 'For private ingress, link the sandbox group to an Express Container Apps environment. The endpoint serves exposed ports on sandboxes in linked groups. Outbound VNet connections are configured separately.',
    url: 'https://sandboxes.azure.com/docs/sandboxes/private-endpoints',
  },
  'front-door-standard-or-premium-profile': frontDoorOrigin,
  'front-door-standard-or-premium-endpoint': frontDoorOrigin,
  'monitor-action-group': {
    text: 'An Event Hubs action can send alerts through Private Link. The receiving Event Hubs namespace owns the connection.',
    url: 'https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups',
  },
  'load-testing-service': {
    text: 'To test an application with a private endpoint, run the load generators in a virtual network that can resolve and reach the application.',
    url: 'https://learn.microsoft.com/en-us/azure/app-testing/load-testing/how-to-test-private-endpoint',
  },
  'microsoft-sentinel-onboarding': {
    text: 'For private access to workspace logs, add the underlying Log Analytics workspace to an Azure Monitor Private Link Scope.',
    url: 'https://learn.microsoft.com/en-us/azure/azure-monitor/logs/private-link-security',
  },
  'container-apps-job': {
    text: 'Jobs run tasks to completion. A job can reach private dependencies through its environment’s network. The managed environment’s inbound private endpoint is used for applications that expose ingress.',
    url: 'https://learn.microsoft.com/en-us/azure/container-apps/jobs',
  },
  'application-gateway': {
    text: 'Enable Private Link on a frontend IP configuration used by a listener. Its configuration name is the group ID. Point the application hostname at the endpoint IP in your DNS.',
    url: 'https://learn.microsoft.com/en-us/azure/application-gateway/private-link-configure',
  },
  'stream-analytics': {
    text: 'A Stream Analytics cluster can create managed private endpoints to inputs and outputs. The destination service determines the group ID and DNS configuration.',
    url: 'https://learn.microsoft.com/en-us/azure/stream-analytics/private-endpoints',
  },
  'logic-apps': {
    text: 'Private inbound endpoints apply to Standard logic apps hosted on Microsoft.Web/sites. This tile describes a Consumption workflow.',
    url: 'https://learn.microsoft.com/en-us/azure/logic-apps/secure-single-tenant-workflow-virtual-network-private-endpoint',
  },
  'app-service-environment': {
    text: 'Enable private endpoint connections for the environment and configure each connection on the individual App Service app.',
    url: 'https://learn.microsoft.com/en-us/azure/app-service/networking/private-endpoint',
  },
  'load-balancer-internal': {
    text: 'Publish a service through Azure Private Link Service attached to a Standard Load Balancer frontend. Consumers connect to the Private Link Service resource.',
    url: 'https://learn.microsoft.com/en-us/azure/private-link/private-link-service-overview',
  },
  'backup-vault': {
    text: 'Azure Backup documents private endpoints for Recovery Services vaults. Data Protection Backup vaults do not currently support them.',
    url: 'https://learn.microsoft.com/en-us/azure/backup/backup-azure-private-endpoints-concept',
  },
  'arc-enabled-kubernetes-cluster': {
    text: 'Associate the connected cluster with an Azure Arc Private Link Scope. Check the Arc Kubernetes regional and feature limitations before configuring DNS.',
    url: 'https://learn.microsoft.com/en-us/azure/azure-arc/kubernetes/private-link',
  },
  'storage-account': {
    text: 'For Data Lake Storage Gen2, configure both dfs and blob connections. Some operations use the Blob endpoint. Secondary group IDs depend on the account’s replication configuration.',
    url: 'https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints',
  },
  'service-bus-namespace': {
    text: 'Private endpoints require a Premium Service Bus namespace.',
    url: 'https://learn.microsoft.com/en-us/azure/service-bus-messaging/private-link-service',
  },
  'container-registry': {
    text: 'Private Link requires a Premium registry. Include data endpoints for each geo-replica when configuring DNS.',
    url: 'https://learn.microsoft.com/en-us/azure/container-registry/container-registry-private-link',
  },
};

const resourceGuidance: Record<string, Guidance> = {
  'microsoft.notificationhubs/namespaces': {
    text: 'Notification Hubs Private Link is in preview. Contact Microsoft to enable it. The namespace connection serves its hubs and uses both private DNS zones.',
    url: 'https://learn.microsoft.com/en-us/azure/notification-hubs/private-link',
  },
  'microsoft.web/sites': {
    text: 'Configure the app and SCM hostnames for deployment tools such as Kudu. A private DNS zone group creates both records. Slots use their own connection and group ID.',
    url: 'https://learn.microsoft.com/en-us/azure/app-service/networking/private-endpoint',
  },
  'microsoft.cognitiveservices/accounts': {
    text: 'These DNS suffixes cover several account kinds. Use the records returned for your account’s private endpoint. Clients continue to call the normal service hostname.',
    url: 'https://learn.microsoft.com/en-us/azure/ai-services/cognitive-services-virtual-networks',
  },
  'microsoft.servicebus/namespaces': guidance['service-bus-namespace'],
};

export function getPrivateEndpoints(item: Item) {
  if (!item.resource || !item.entity || /^(Retired|Discontinued|Legacy cluster type)/.test(item.lifecycle ?? '')) return;
  const related = relatedTargets[item.id];
  const target = related?.type ?? `${item.resource}/${item.entity}`;
  const mappings = dnsByType[target.toLowerCase()];
  const note = guidance[item.id] ?? resourceGuidance[target.toLowerCase()];
  if (!mappings && !note) return;
  const clouds: CloudMappings = {};
  for (const [cloud, rows] of Object.entries(mappings ?? {})) {
    const groupFilter = related?.groups;
    const applicable = rows.filter(row => (!row.product || (item.id === 'azure-managed-redis' && row.product === 'Azure Managed Redis')) &&
      (!groupFilter || row.groups.some(group => groupFilter.includes(group))));
    if (applicable.length) clouds[cloud] = applicable;
  }
  return { target: mappings ? target : undefined, related: Boolean(related), clouds, note };
}

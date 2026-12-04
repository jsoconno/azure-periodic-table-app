# Azure service catalog review

Reviewed December 4, 2026. Each service name below links to its product or resource documentation. The resource type identifies what the tile represents. The private endpoint column shows the connection target or points to service-specific guidance. A dash means this review recorded no mapping or guidance for that entry. Cloud coverage reflects published DNS records. Region, SKU and feature prerequisites still apply.

The review covered names and abbreviations, descriptions, resource identity and scope, lifecycle, reference links, code examples and private connectivity. The release includes corrections for Azure Arc, Static Web Apps, AI account kinds and several retired services. Terraform examples received offline schema checks. Full Bicep examples were compiled and ARM files parsed as JSON. Schema excerpts are labeled on the service pages. Live Azure deployment and signed-in portal navigation were outside the checks.

The DNS snapshot can be refreshed with `python3 python/refresh-private-endpoint-dns.py` using Requests and Beautiful Soup. The service resolver handles parent resources and product-specific exceptions such as the Notification Hubs preview. [Private endpoint DNS](https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns) · [Private Link availability](https://learn.microsoft.com/en-us/azure/private-link/availability) · [Resource naming rules](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/resource-name-rules)

## AI & ML

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [Anomaly Detector](https://learn.microsoft.com/en-us/lifecycle/end-of-support/end-of-support-2026) | `Microsoft.CognitiveServices/accounts` | — | — |
| [Azure AI Content Safety](https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview) | `Microsoft.CognitiveServices/accounts` | Direct | Public, Government |
| [Azure AI Face](https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview-identity) | `Microsoft.CognitiveServices/accounts` | Direct | Public, Government |
| [Azure AI Language](https://learn.microsoft.com/en-us/azure/ai-services/language-service/overview) | `Microsoft.CognitiveServices/accounts` | Direct | Public, Government |
| [Azure AI Search](https://learn.microsoft.com/en-us/azure/search/) | `Microsoft.Search/searchServices` | Direct | Public, Government |
| [Azure AI Video Indexer](https://learn.microsoft.com/en-us/azure/azure-video-indexer/video-indexer-overview) | `Microsoft.VideoIndexer/accounts` | Direct | Public |
| [Azure AI Vision](https://learn.microsoft.com/en-us/azure/ai-services/computer-vision/overview) | `Microsoft.CognitiveServices/accounts` | Direct | Public, Government |
| [Azure Bot Service](https://learn.microsoft.com/en-us/azure/bot-service/) | `Microsoft.BotService/botServices` | Direct | Public |
| [Azure Document Intelligence](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/overview) | `Microsoft.CognitiveServices/accounts` | Direct | Public, Government |
| [Azure Machine Learning workspace](https://learn.microsoft.com/en-us/azure/machine-learning/concept-workspace) | `Microsoft.MachineLearningServices/workspaces` | Direct | Public, Government, China |
| [Azure OpenAI](https://learn.microsoft.com/en-us/azure/ai-services/openai/overview) | `Microsoft.CognitiveServices/accounts` | Direct | Public, Government |
| [Azure Speech](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/overview) | `Microsoft.CognitiveServices/accounts` | Direct | Public, Government |
| [Azure Translator](https://learn.microsoft.com/en-us/azure/ai-services/translator/overview) | `Microsoft.CognitiveServices/accounts` | Direct | Public, Government |
| [Immersive Reader](https://learn.microsoft.com/en-us/azure/ai-services/immersive-reader/overview) | `Microsoft.CognitiveServices/accounts` | Direct | Public, Government |
| [Metrics Advisor](https://learn.microsoft.com/en-us/lifecycle/end-of-support/end-of-support-2026) | `Microsoft.CognitiveServices/accounts` | — | — |
| [Microsoft Foundry account](https://learn.microsoft.com/en-us/azure/ai-foundry/what-is-azure-ai-foundry) | `Microsoft.CognitiveServices/accounts` | Direct | Public, Government |
| [Microsoft Foundry project](https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/architecture) | `Microsoft.CognitiveServices/accounts/projects` | `Microsoft.CognitiveServices/accounts` | Public, Government |
| [Personalizer](https://learn.microsoft.com/en-us/lifecycle/end-of-support/end-of-support-2026) | `Microsoft.CognitiveServices/accounts` | — | — |

## Analytics & IoT

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [Analysis Services server](https://learn.microsoft.com/en-us/analysis-services/azure-analysis-services/?view=sql-analysis-services-2025) | `Microsoft.AnalysisServices/servers` | — | — |
| [Azure Data Lake Storage Gen1](https://learn.microsoft.com/en-us/previous-versions/azure/data-lake-store/data-lake-store-overview) | `Microsoft.DataLakeStore/accounts` | — | — |
| [Azure Databricks workspace](https://learn.microsoft.com/en-us/azure/databricks/) | `Microsoft.Databricks/workspaces` | Direct | Public, Government |
| [Data Explorer cluster](https://learn.microsoft.com/en-us/azure/data-explorer/) | `Microsoft.Kusto/clusters` | Direct | Public, China |
| [Data Explorer database](https://learn.microsoft.com/en-us/azure/data-explorer/) | `Microsoft.Kusto/clusters/databases` | `Microsoft.Kusto/clusters` | Public, China |
| [Data Factory](https://learn.microsoft.com/en-us/azure/data-factory/) | `Microsoft.DataFactory/factories` | Direct | Public, Government, China |
| [Data Lake Analytics account](https://learn.microsoft.com/en-us/previous-versions/azure/data-lake-analytics/data-lake-analytics-overview) | `Microsoft.DataLakeAnalytics/accounts` | — | — |
| [Device Provisioning Service certificate](https://learn.microsoft.com/en-us/azure/iot-dps/) | `Microsoft.Devices/provisioningServices/certificates` | `Microsoft.Devices/provisioningServices` | Public, Government, China |
| [Digital Twins instance](https://learn.microsoft.com/en-us/azure/digital-twins/) | `Microsoft.DigitalTwins/digitalTwinsInstances` | Direct | Public |
| [Event Grid custom topic](https://learn.microsoft.com/en-us/azure/event-grid/) | `Microsoft.EventGrid/topics` | Direct | Public, Government |
| [Event Grid domain](https://learn.microsoft.com/en-us/azure/event-grid/) | `Microsoft.EventGrid/domains` | Direct | Public, Government |
| [Event Grid namespace](https://learn.microsoft.com/en-us/azure/event-grid/concepts-event-grid-namespaces) | `Microsoft.EventGrid/namespaces` | Direct | Public |
| [Event Grid subscription](https://learn.microsoft.com/en-us/azure/event-grid/) | `Microsoft.EventGrid/eventSubscriptions` | — | — |
| [Event Grid system topic](https://learn.microsoft.com/en-us/azure/event-grid/system-topics) | `Microsoft.EventGrid/systemTopics` | — | — |
| [Event hub](https://learn.microsoft.com/en-us/azure/event-hubs/) | `Microsoft.EventHub/namespaces/eventhubs` | `Microsoft.EventHub/namespaces` | Public, Government, China |
| [Event Hubs consumer group](https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-features) | `Microsoft.EventHub/namespaces/eventhubs/consumergroups` | `Microsoft.EventHub/namespaces` | Public, Government, China |
| [Event Hubs namespace](https://learn.microsoft.com/en-us/azure/event-hubs/) | `Microsoft.EventHub/namespaces` | Direct | Public, Government, China |
| [HDInsight Hadoop cluster](https://learn.microsoft.com/en-us/azure/hdinsight/) | `Microsoft.HDInsight/clusters` | Direct | Public |
| [HDInsight HBase cluster](https://learn.microsoft.com/en-us/azure/hdinsight/) | `Microsoft.HDInsight/clusters` | Direct | Public |
| [HDInsight Kafka cluster](https://learn.microsoft.com/en-us/azure/hdinsight/) | `Microsoft.HDInsight/clusters` | Direct | Public |
| [HDInsight ML Services cluster](https://learn.microsoft.com/en-us/azure/hdinsight/hdinsight-component-versioning) | `Microsoft.HDInsight/clusters` | — | — |
| [HDInsight Spark cluster](https://learn.microsoft.com/en-us/azure/hdinsight/) | `Microsoft.HDInsight/clusters` | Direct | Public |
| [HDInsight Storm cluster](https://learn.microsoft.com/en-us/azure/hdinsight/hdinsight-component-versioning) | `Microsoft.HDInsight/clusters` | — | — |
| [IoT Hub](https://learn.microsoft.com/en-us/azure/iot-hub/) | `Microsoft.Devices/IotHubs` | Direct | Public, Government, China |
| [IoT Hub Device Provisioning Service](https://learn.microsoft.com/en-us/azure/iot-dps/) | `Microsoft.Devices/provisioningServices` | Direct | Public, Government, China |
| [Microsoft Fabric capacity](https://learn.microsoft.com/en-us/fabric/fundamentals/) | `Microsoft.Fabric/capacities` | `Microsoft.Fabric/privateLinkServicesForFabric` | Public |
| [Power BI Embedded capacity](https://learn.microsoft.com/en-us/power-bi/fundamentals/) | `Microsoft.PowerBIDedicated/capacities` | — | — |
| [Power BI Workspace Collection](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embedded-analytics-power-bi) | `Microsoft.PowerBI/workspaceCollections` | — | — |
| [Stream Analytics job](https://learn.microsoft.com/en-us/azure/stream-analytics/) | `Microsoft.StreamAnalytics/streamingjobs` | Service guidance | — |
| [Synapse Analytics workspace](https://learn.microsoft.com/en-us/azure/synapse-analytics/) | `Microsoft.Synapse/workspaces` | Direct | Public, Government |
| [Synapse dedicated SQL pool](https://learn.microsoft.com/en-us/azure/synapse-analytics/sql-data-warehouse/sql-data-warehouse-overview-what-is) | `Microsoft.Synapse/workspaces/sqlPools` | `Microsoft.Synapse/workspaces` | Public, Government |
| [Synapse Spark pool](https://learn.microsoft.com/en-us/azure/synapse-analytics/spark/apache-spark-overview) | `Microsoft.Synapse/workspaces/bigDataPools` | `Microsoft.Synapse/workspaces` | Public, Government |
| [Time Series Insights environment](https://learn.microsoft.com/en-us/previous-versions/azure/time-series-insights/overview-what-is-tsi) | `Microsoft.TimeSeriesInsights/environments` | — | — |

## Compute & Web

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [App Service Environment](https://learn.microsoft.com/en-us/azure/app-service/environment/creation) | `Microsoft.Web/hostingEnvironments` | Service guidance | — |
| [App Service plan](https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans) | `Microsoft.Web/serverfarms` | — | — |
| [App Service web app](https://learn.microsoft.com/en-us/azure/app-service/) | `Microsoft.Web/sites` | Direct | Public, Government, China |
| [Arc-enabled Kubernetes cluster](https://learn.microsoft.com/en-us/azure/azure-arc/kubernetes/overview) | `Microsoft.Kubernetes/connectedClusters` | `Microsoft.HybridCompute/privateLinkScopes` | Public |
| [Availability set](https://learn.microsoft.com/en-us/azure/virtual-machines/availability) | `Microsoft.Compute/availabilitySets` | — | — |
| [Azure Arc-enabled server](https://learn.microsoft.com/en-us/azure/azure-arc/servers/) | `Microsoft.HybridCompute/machines` | `Microsoft.HybridCompute/privateLinkScopes` | Public |
| [Azure Compute Gallery](https://learn.microsoft.com/en-us/azure/virtual-machines/shared-image-galleries) | `Microsoft.Compute/galleries` | — | — |
| [Azure Load Testing](https://learn.microsoft.com/en-us/azure/app-testing/) | `Microsoft.LoadTestService/loadTests` | Service guidance | — |
| [Batch account](https://learn.microsoft.com/en-us/azure/batch/) | `Microsoft.Batch/batchAccounts` | Direct | Public, Government, China |
| [Disk encryption set](https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption) | `Microsoft.Compute/diskEncryptionSets` | — | — |
| [Function app](https://learn.microsoft.com/en-us/azure/azure-functions/) | `Microsoft.Web/sites` | Direct | Public, Government, China |
| [Linux virtual machine](https://learn.microsoft.com/en-us/azure/virtual-machines/) | `Microsoft.Compute/virtualMachines` | — | — |
| [Linux VM scale set](https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/) | `Microsoft.Compute/virtualMachineScaleSets` | — | — |
| [Maintenance configuration](https://learn.microsoft.com/en-us/azure/virtual-machines/maintenance-configurations) | `Microsoft.Maintenance/maintenanceConfigurations` | — | — |
| [Managed data disk](https://learn.microsoft.com/en-us/azure/virtual-machines/managed-disks-overview) | `Microsoft.Compute/disks` | `Microsoft.Compute/diskAccesses` | Public |
| [Managed OS disk](https://learn.microsoft.com/en-us/azure/virtual-machines/managed-disks-overview) | `Microsoft.Compute/disks` | `Microsoft.Compute/diskAccesses` | Public |
| [Notification hub](https://learn.microsoft.com/en-us/azure/notification-hubs/) | `Microsoft.NotificationHubs/namespaces/notificationHubs` | `Microsoft.NotificationHubs/namespaces` | Public |
| [Notification Hubs namespace](https://learn.microsoft.com/en-us/azure/notification-hubs/) | `Microsoft.NotificationHubs/namespaces` | Direct | Public |
| [Snapshot](https://learn.microsoft.com/en-us/azure/virtual-machines/disks-incremental-snapshots) | `Microsoft.Compute/snapshots` | `Microsoft.Compute/diskAccesses` | Public |
| [Static web app](https://learn.microsoft.com/en-us/azure/static-web-apps/overview) | `Microsoft.Web/staticSites` | Direct | Public |
| [VM Image Builder template](https://learn.microsoft.com/en-us/azure/virtual-machines/image-builder-overview) | `Microsoft.VirtualMachineImages/imageTemplates` | — | — |
| [Windows virtual machine](https://learn.microsoft.com/en-us/azure/virtual-machines/) | `Microsoft.Compute/virtualMachines` | — | — |
| [Windows VM scale set](https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/) | `Microsoft.Compute/virtualMachineScaleSets` | — | — |

## Containers

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [AKS node pool](https://learn.microsoft.com/en-us/azure/aks/create-node-pools) | `Microsoft.ContainerService/managedClusters/agentPools` | `Microsoft.ContainerService/managedClusters` | Public, Government |
| [Azure Container Apps Sandboxes](https://learn.microsoft.com/en-us/azure/container-apps/sandboxes-overview) | `Microsoft.App/sandboxGroups` | `Microsoft.App/managedEnvironments` | Public |
| [Azure Kubernetes Fleet Manager](https://learn.microsoft.com/en-us/azure/kubernetes-fleet/overview) | `Microsoft.ContainerService/fleets` | — | — |
| [Azure Kubernetes Service (AKS)](https://learn.microsoft.com/en-us/azure/aks/) | `Microsoft.ContainerService/managedClusters` | Direct | Public, Government |
| [Container app](https://learn.microsoft.com/en-us/azure/container-apps/) | `Microsoft.App/containerApps` | `Microsoft.App/managedEnvironments` | Public |
| [Container Apps environment](https://learn.microsoft.com/en-us/azure/container-apps/) | `Microsoft.App/managedEnvironments` | Direct | Public |
| [Container Apps job](https://learn.microsoft.com/en-us/azure/container-apps/jobs) | `Microsoft.App/jobs` | Service guidance | — |
| [Container instance group](https://learn.microsoft.com/en-us/azure/container-instances/) | `Microsoft.ContainerInstance/containerGroups` | — | — |
| [Container registry](https://learn.microsoft.com/en-us/azure/container-registry/) | `Microsoft.ContainerRegistry/registries` | Direct | Public, Government |
| [Service Fabric cluster](https://learn.microsoft.com/en-us/azure/service-fabric/) | `Microsoft.ServiceFabric/clusters` | — | — |
| [Service Fabric managed cluster](https://learn.microsoft.com/en-us/azure/service-fabric/) | `Microsoft.ServiceFabric/managedClusters` | — | — |

## Databases

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [Azure Cache for Redis](https://learn.microsoft.com/en-us/azure/azure-cache-for-redis/retirement-faq) | `Microsoft.Cache/Redis` | Direct | Public, Government, China |
| [Azure Cosmos DB account](https://learn.microsoft.com/en-us/azure/cosmos-db/) | `Microsoft.DocumentDB/databaseAccounts` | Direct | Public, Government, China |
| [Azure Managed Redis](https://learn.microsoft.com/en-us/azure/redis/overview) | `Microsoft.Cache/redisEnterprise` | Direct | Public |
| [Azure SQL Database](https://learn.microsoft.com/en-us/azure/azure-sql/?view=azuresql-db) | `Microsoft.Sql/servers/databases` | `Microsoft.Sql/servers` | Public, Government, China |
| [Azure SQL logical server](https://learn.microsoft.com/en-us/azure/azure-sql/?view=azuresql-db) | `Microsoft.Sql/servers` | Direct | Public, Government, China |
| [Cosmos DB for NoSQL container](https://learn.microsoft.com/en-us/azure/cosmos-db/partitioning-overview) | `Microsoft.DocumentDB/databaseAccounts/sqlDatabases/containers` | `Microsoft.DocumentDB/databaseAccounts` | Public, Government, China |
| [Cosmos DB for NoSQL database](https://learn.microsoft.com/en-us/azure/cosmos-db/resource-model) | `Microsoft.DocumentDB/databaseAccounts/sqlDatabases` | `Microsoft.DocumentDB/databaseAccounts` | Public, Government, China |
| [MySQL database](https://learn.microsoft.com/en-us/azure/mysql/) | `Microsoft.DBforMySQL/flexibleServers/databases` | `Microsoft.DBforMySQL/flexibleServers` | Public, Government, China |
| [MySQL Flexible Server](https://learn.microsoft.com/en-us/azure/mysql/flexible-server/overview) | `Microsoft.DBforMySQL/flexibleServers` | Direct | Public, Government, China |
| [PostgreSQL database](https://learn.microsoft.com/en-us/azure/postgresql/) | `Microsoft.DBforPostgreSQL/flexibleServers/databases` | `Microsoft.DBforPostgreSQL/flexibleServers` | Public, Government, China |
| [PostgreSQL Flexible Server](https://learn.microsoft.com/en-us/azure/postgresql/flexible-server/overview) | `Microsoft.DBforPostgreSQL/flexibleServers` | Direct | Public, Government, China |
| [SQL elastic pool](https://learn.microsoft.com/en-us/azure/azure-sql/database/elastic-pool-overview) | `Microsoft.Sql/servers/elasticPools` | `Microsoft.Sql/servers` | Public, Government, China |
| [SQL managed instance](https://learn.microsoft.com/en-us/azure/azure-sql/managed-instance/sql-managed-instance-paas-overview?view=azuresql) | `Microsoft.Sql/managedInstances` | Direct | Public, Government |
| [SQL Server Stretch Database](https://learn.microsoft.com/en-us/azure/azure-sql/?view=azuresql) | `Microsoft.Sql/servers/databases` | — | — |

## Dev Tools

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [App Configuration store](https://learn.microsoft.com/en-us/azure/azure-app-configuration/) | `Microsoft.AppConfiguration/configurationStores` | Direct | Public, Government |
| [Azure Web PubSub](https://learn.microsoft.com/en-us/azure/azure-web-pubsub/overview) | `Microsoft.SignalRService/webPubSub` | Direct | Public |
| [Managed DevOps pool](https://learn.microsoft.com/en-us/azure/devops/managed-devops-pools/overview) | `Microsoft.DevOpsInfrastructure/pools` | — | — |
| [Maps account](https://learn.microsoft.com/en-us/azure/azure-maps/) | `Microsoft.Maps/accounts` | Direct | Public |
| [SignalR Service](https://learn.microsoft.com/en-us/azure/azure-signalr/) | `Microsoft.SignalRService/signalR` | Direct | Public, China |

## General

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [Azure Policy assignment](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/assignment-structure) | `Microsoft.Authorization/policyAssignments` | — | — |
| [Azure Policy definition](https://learn.microsoft.com/en-us/azure/governance/policy/overview#initiative-definition) | `Microsoft.Authorization/policyDefinitions` | — | — |
| [Azure Policy initiative](https://learn.microsoft.com/en-us/azure/governance/policy/overview#initiative-definition) | `Microsoft.Authorization/policySetDefinitions` | — | — |
| [Deployment stack](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deployment-stacks) | `Microsoft.Resources/deploymentStacks` | — | — |
| [Management group](https://learn.microsoft.com/en-us/azure/governance/management-groups/) | `Microsoft.Management/managementGroups` | — | — |
| [Resource group](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/manage-resource-groups-portal) | `Microsoft.Resources/resourcegroups` | — | — |
| [Subscription](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/resource-org-subscriptions) | `Microsoft.Subscription/aliases` | — | — |
| [Template spec](https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/template-specs) | `Microsoft.Resources/templateSpecs` | — | — |

## Integration

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [API Management service](https://learn.microsoft.com/en-us/azure/api-management/) | `Microsoft.ApiManagement/service` | Direct | Public, Government |
| [Integration account](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-enterprise-integration-overview) | `Microsoft.Logic/integrationAccounts` | — | — |
| [Logic Apps Consumption workflow](https://learn.microsoft.com/en-us/azure/logic-apps/) | `Microsoft.Logic/workflows` | Service guidance | — |
| [Service Bus namespace](https://learn.microsoft.com/en-us/azure/service-bus-messaging/) | `Microsoft.ServiceBus/namespaces` | Direct | Public, Government, China |
| [Service Bus queue](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions#queues) | `Microsoft.ServiceBus/namespaces/queues` | `Microsoft.ServiceBus/namespaces` | Public, Government, China |
| [Service Bus subscription rule](https://learn.microsoft.com/en-us/azure/service-bus-messaging/topic-filters) | `Microsoft.ServiceBus/namespaces/topics/subscriptions/rules` | `Microsoft.ServiceBus/namespaces` | Public, Government, China |
| [Service Bus topic](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions#topics-and-subscriptions) | `Microsoft.ServiceBus/namespaces/topics` | `Microsoft.ServiceBus/namespaces` | Public, Government, China |
| [Service Bus topic subscription](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-queues-topics-subscriptions) | `Microsoft.ServiceBus/namespaces/topics/subscriptions` | `Microsoft.ServiceBus/namespaces` | Public, Government, China |

## Management

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [Application Insights](https://learn.microsoft.com/en-us/azure/azure-monitor/app/app-insights-overview) | `Microsoft.Insights/components` | `Microsoft.Insights/privateLinkScopes` | Public, Government |
| [Automation account](https://learn.microsoft.com/en-us/azure/automation/) | `Microsoft.Automation/automationAccounts` | Direct | Public, Government, China |
| [Azure Monitor action group](https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/action-groups) | `Microsoft.Insights/actionGroups` | Service guidance | — |
| [Azure Monitor diagnostic setting](https://learn.microsoft.com/en-us/azure/azure-monitor/platform/diagnostic-settings) | `Microsoft.Insights/diagnosticSettings` | — | — |
| [Azure Monitor workspace](https://learn.microsoft.com/en-us/azure/azure-monitor/metrics/azure-monitor-workspace-overview) | `Microsoft.Monitor/accounts` | Direct | Public |
| [Backup vault](https://learn.microsoft.com/en-us/azure/backup/backup-vault-overview) | `Microsoft.DataProtection/backupVaults` | Service guidance | — |
| [Blueprint](https://learn.microsoft.com/en-us/azure/governance/blueprints/blueprint-retirement) | `Microsoft.Blueprint/blueprints` | — | — |
| [Blueprint assignment](https://learn.microsoft.com/en-us/azure/governance/blueprints/blueprint-retirement) | `Microsoft.Blueprint/blueprintAssignments` | — | — |
| [Data collection endpoint](https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/data-collection-endpoint-overview) | `Microsoft.Insights/dataCollectionEndpoints` | `Microsoft.Insights/privateLinkScopes` | Public, Government |
| [Data collection rule](https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/data-collection-rule-overview) | `Microsoft.Insights/dataCollectionRules` | — | — |
| [Log Analytics workspace](https://learn.microsoft.com/en-us/azure/azure-monitor/logs/log-analytics-workspace-overview) | `Microsoft.OperationalInsights/workspaces` | `Microsoft.Insights/privateLinkScopes` | Public, Government |
| [Metric alert](https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-types) | `Microsoft.Insights/metricAlerts` | — | — |
| [Microsoft Purview account](https://learn.microsoft.com/en-us/purview/) | `Microsoft.Purview/accounts` | Direct | Public |

## Migration

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [Azure Catalyst project](https://learn.microsoft.com/en-us/azure/migrate/migrate-overview) | `Microsoft.Migrate/migrateProjects` | Direct | Public, Government |
| [Database migration service](https://learn.microsoft.com/en-us/azure/dms/) | `Microsoft.DataMigration/services` | — | — |
| [Database Migration Service project](https://learn.microsoft.com/en-us/azure/migrate/?view=migrate) | `Microsoft.DataMigration/services/projects` | — | — |
| [Recovery Services vault](https://learn.microsoft.com/en-us/azure/backup/backup-azure-recovery-services-vault-overview) | `Microsoft.RecoveryServices/vaults` | Direct | Public, Government |

## Networking

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [Application gateway](https://learn.microsoft.com/en-us/azure/application-gateway/) | `Microsoft.Network/applicationGateways` | Service guidance | — |
| [Application Gateway WAF policy](https://learn.microsoft.com/en-us/azure/web-application-firewall/) | `Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies` | — | — |
| [Application security group](https://learn.microsoft.com/en-us/azure/virtual-network/application-security-groups) | `Microsoft.Network/applicationSecurityGroups` | — | — |
| [Azure Bastion](https://learn.microsoft.com/en-us/azure/bastion/) | `Microsoft.Network/bastionHosts` | — | — |
| [Azure Firewall](https://learn.microsoft.com/en-us/azure/firewall/overview) | `Microsoft.Network/azureFirewalls` | — | — |
| [Azure Firewall policy](https://learn.microsoft.com/en-us/azure/firewall-manager/policy-overview) | `Microsoft.Network/firewallPolicies` | — | — |
| [Azure Front Door (classic)](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-cdn-comparison) | `Microsoft.Network/frontDoors` | — | — |
| [CDN endpoint](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-cdn-comparison) | `Microsoft.Cdn/profiles/endpoints` | — | — |
| [CDN profile](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-cdn-comparison) | `Microsoft.Cdn/profiles` | — | — |
| [DDoS protection plan](https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-overview) | `Microsoft.Network/ddosProtectionPlans` | — | — |
| [DNS forwarding ruleset](https://learn.microsoft.com/en-us/azure/dns/private-resolver-endpoints-rulesets) | `Microsoft.Network/dnsForwardingRulesets` | — | — |
| [DNS Private Resolver](https://learn.microsoft.com/en-us/azure/dns/dns-private-resolver-overview) | `Microsoft.Network/dnsResolvers` | — | — |
| [DNS zone](https://learn.microsoft.com/en-us/azure/dns/dns-overview) | `Microsoft.Network/dnsZones` | — | — |
| [ExpressRoute circuit](https://learn.microsoft.com/en-us/azure/expressroute/) | `Microsoft.Network/expressRouteCircuits` | — | — |
| [ExpressRoute connection](https://learn.microsoft.com/en-us/windows-365/enterprise/azure-network-connections) | `Microsoft.Network/connections` | — | — |
| [Front Door Standard or Premium endpoint](https://learn.microsoft.com/en-us/azure/frontdoor/endpoint) | `Microsoft.Cdn/profiles/afdEndpoints` | Service guidance | — |
| [Front Door Standard or Premium profile](https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview) | `Microsoft.Cdn/profiles` | Service guidance | — |
| [Front Door WAF policy](https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/afds-overview) | `Microsoft.Network/frontdoorWebApplicationFirewallPolicies` | — | — |
| [Internal load balancer](https://learn.microsoft.com/en-us/azure/load-balancer/) | `Microsoft.Network/loadBalancers` | Service guidance | — |
| [Load balancer rule](https://learn.microsoft.com/en-us/azure/load-balancer/) | `Microsoft.Network/loadBalancers` | — | — |
| [Local network gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/) | `Microsoft.Network/localNetworkGateways` | — | — |
| [NAT gateway](https://learn.microsoft.com/en-us/azure/nat-gateway/) | `Microsoft.Network/natGateways` | — | — |
| [Network interface (nic)](https://learn.microsoft.com/en-us/azure/virtual-network/) | `Microsoft.Network/networkInterfaces` | — | — |
| [Network security group (nsg)](https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview) | `Microsoft.Network/networkSecurityGroups` | — | — |
| [Network watcher](https://learn.microsoft.com/en-us/azure/network-watcher/) | `Microsoft.Network/networkWatchers` | — | — |
| [NSG security rule](https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview) | `Microsoft.Network/networkSecurityGroups/securityRules` | — | — |
| [Private DNS zone](https://learn.microsoft.com/en-us/azure/dns/private-dns-overview) | `Microsoft.Network/privateDnsZones` | — | — |
| [Private endpoint](https://learn.microsoft.com/en-us/azure/private-link/) | `Microsoft.Network/privateEndpoints` | — | — |
| [Public IP address](https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-addresses) | `Microsoft.Network/publicIPAddresses` | — | — |
| [Public IP prefix](https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-address-prefix) | `Microsoft.Network/publicIPPrefixes` | — | — |
| [Public load balancer](https://learn.microsoft.com/en-us/azure/load-balancer/) | `Microsoft.Network/loadBalancers` | — | — |
| [Route filter](https://learn.microsoft.com/en-us/azure/expressroute/how-to-routefilter-portal) | `Microsoft.Network/routeFilters` | — | — |
| [Route table](https://learn.microsoft.com/en-us/azure/virtual-network/manage-route-table) | `Microsoft.Network/routeTables` | — | — |
| [Service endpoint policy](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoint-policies-overview) | `Microsoft.Network/serviceEndpointPolicies` | — | — |
| [Subnet](https://learn.microsoft.com/en-us/azure/virtual-network/) | `Microsoft.Network/virtualnetworks/subnets` | — | — |
| [Traffic Manager profile](https://learn.microsoft.com/en-us/azure/traffic-manager/) | `Microsoft.Network/trafficmanagerprofiles` | — | — |
| [User defined route (udr)](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview#user-defined) | `Microsoft.Network/routeTables/routes` | — | — |
| [Virtual network](https://learn.microsoft.com/en-us/azure/virtual-network/) | `Microsoft.Network/virtualNetworks` | — | — |
| [Virtual network gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways) | `Microsoft.Network/virtualNetworkGateways` | — | — |
| [Virtual network peering](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview) | `Microsoft.Network/virtualNetworks/virtualNetworkPeerings` | — | — |
| [Virtual WAN](https://learn.microsoft.com/en-us/azure/virtual-wan/) | `Microsoft.Network/virtualWans` | — | — |
| [Virtual WAN hub](https://learn.microsoft.com/en-us/azure/virtual-wan/hub-settings) | `Microsoft.Network/virtualHubs` | — | — |
| [Virtual WAN VPN connection](https://learn.microsoft.com/en-us/azure/vpn-gateway/tutorial-site-to-site-portal) | `Microsoft.Network/vpnGateways/vpnConnections` | — | — |
| [Virtual WAN VPN gateway](https://learn.microsoft.com/en-us/azure/vpn-gateway/) | `Microsoft.Network/vpnGateways` | — | — |
| [VPN site](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-devices) | `Microsoft.Network/vpnSites` | — | — |
| [WAF rule group override](https://learn.microsoft.com/en-us/azure/web-application-firewall/) | `Microsoft.Network/ApplicationGatewayWebApplicationFirewallPolicies` | — | — |

## Security

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [Defender for Cloud plan](https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction) | `Microsoft.Security/pricings` | — | — |
| [Key Vault](https://learn.microsoft.com/en-us/azure/key-vault/general/) | `Microsoft.KeyVault/vaults` | Direct | Public, Government, China |
| [Key Vault Managed HSM](https://learn.microsoft.com/en-us/azure/key-vault/managed-hsm/overview) | `Microsoft.KeyVault/managedHSMs` | Direct | Public |
| [Microsoft Sentinel onboarding](https://learn.microsoft.com/en-us/azure/sentinel/overview) | `Microsoft.SecurityInsights/onboardingStates` | `Microsoft.Insights/privateLinkScopes` | Public, Government |
| [RBAC role assignment](https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments) | `Microsoft.Authorization/roleAssignments` | — | — |
| [User-assigned managed identity](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/) | `Microsoft.ManagedIdentity/userAssignedIdentities` | — | — |

## Storage

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [Azure File Sync](https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-introduction) | `Microsoft.StorageSync/storageSyncServices` | Direct | Public, China |
| [Azure Files share](https://learn.microsoft.com/en-us/azure/storage/files/storage-files-introduction) | `Microsoft.Storage/storageAccounts/fileServices/shares` | `Microsoft.Storage/storageAccounts` | Public, Government, China |
| [Blob container](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blobs-introduction) | `Microsoft.Storage/storageAccounts/blobServices/containers` | `Microsoft.Storage/storageAccounts` | Public, Government, China |
| [Storage account](https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview) | `Microsoft.Storage/storageAccounts` | Direct | Public, Government, China |
| [Storage queue](https://learn.microsoft.com/en-us/azure/storage/queues/storage-queues-introduction) | `Microsoft.Storage/storageAccounts/queueServices/queues` | `Microsoft.Storage/storageAccounts` | Public, Government, China |
| [Storage table](https://learn.microsoft.com/en-us/azure/storage/tables/table-storage-overview) | `Microsoft.Storage/storageAccounts/tableServices/tables` | `Microsoft.Storage/storageAccounts` | Public, Government, China |
| [StorSimple](https://learn.microsoft.com/en-us/previous-versions/azure/storsimple/) | `Microsoft.StorSimple/managers` | — | — |

## Virtual Desktop

| Service | Resource type | Private endpoint target or guidance | DNS coverage |
| --- | --- | --- | --- |
| [Virtual Desktop application group](https://learn.microsoft.com/en-us/azure/virtual-desktop/publish-applications-stream-remoteapp) | `Microsoft.DesktopVirtualization/applicationGroups` | — | — |
| [Virtual Desktop host pool](https://learn.microsoft.com/en-us/azure/virtual-desktop/) | `Microsoft.DesktopVirtualization/hostPools` | Direct | Public |
| [Virtual Desktop scaling plan](https://learn.microsoft.com/en-us/azure/virtual-desktop/autoscale-scaling-plan) | `Microsoft.DesktopVirtualization/scalingPlans` | — | — |
| [Virtual Desktop workspace](https://learn.microsoft.com/en-us/azure/virtual-desktop/) | `Microsoft.DesktopVirtualization/workspaces` | Direct | Public, Government, China |

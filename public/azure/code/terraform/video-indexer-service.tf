terraform {
  required_providers {
    azapi = {
      source  = "Azure/azapi"
      version = "~> 2.0"
    }
  }
}

variable "resource_id" {
  type = string
}

data "azapi_resource" "existing" {
  type        = "Microsoft.VideoIndexer/accounts@2025-04-01"
  resource_id = var.resource_id
}

output "name" {
  value = data.azapi_resource.existing.name
}

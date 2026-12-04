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
  type        = "Microsoft.Blueprint/blueprintAssignments@2018-11-01-preview"
  resource_id = var.resource_id
}

output "name" {
  value = data.azapi_resource.existing.name
}

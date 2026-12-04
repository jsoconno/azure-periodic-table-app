terraform {
  required_providers {
    azapi = {
      source  = "Azure/azapi"
      version = "~> 2.0"
    }
  }
}

variable "name" {
  type = string
}

variable "parent_id" {
  description = "Full Azure resource ID of the parent resource or resource group."
  type        = string
}

resource "azapi_resource" "example" {
  type      = "Microsoft.ServiceBus/namespaces/topics/subscriptions/rules@2026-01-01"
  name      = var.name
  parent_id = var.parent_id

  body = {
    properties = {
      filterType = "SqlFilter"
      sqlFilter = {
        sqlExpression = "priority = 'high'"
      }
    }
  }
}

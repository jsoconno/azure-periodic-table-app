terraform {
  required_providers {
    azapi = {
      source  = "Azure/azapi"
      version = "~> 2.0"
    }
  }
}

variable "environmentId" {
  type = string
}

variable "image" {
  type = string
}

variable "location" {
  type = string
}

variable "name" {
  type = string
}

variable "parent_id" {
  description = "Full Azure resource ID of the parent resource or resource group."
  type        = string
}

resource "azapi_resource" "example" {
  type      = "Microsoft.App/jobs@2026-07-01"
  name      = var.name
  parent_id = var.parent_id
  location  = var.location

  body = {
    properties = {
      environmentId = var.environmentId
      configuration = {
        triggerType       = "Manual"
        replicaTimeout    = 300
        replicaRetryLimit = 1
        manualTriggerConfig = {
          parallelism            = 1
          replicaCompletionCount = 1
        }
      }
      template = {
        containers = [
          {
            name  = "worker"
            image = var.image
            resources = {
              cpu    = 1
              memory = "2Gi"
            }
          }
        ]
      }
    }
  }
}

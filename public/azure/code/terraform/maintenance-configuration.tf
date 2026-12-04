terraform {
  required_providers {
    azapi = {
      source  = "Azure/azapi"
      version = "~> 2.0"
    }
  }
}

variable "location" {
  type = string
}

variable "name" {
  type = string
}

variable "windowStart" {
  type = string
}

variable "parent_id" {
  description = "Full Azure resource ID of the parent resource or resource group."
  type        = string
}

resource "azapi_resource" "example" {
  type      = "Microsoft.Maintenance/maintenanceConfigurations@2023-04-01"
  name      = var.name
  parent_id = var.parent_id
  location  = var.location

  body = {
    properties = {
      maintenanceScope = "SQLDB"
      visibility       = "Custom"
      maintenanceWindow = {
        startDateTime = var.windowStart
        duration      = "05:00"
        timeZone      = "UTC"
        recurEvery    = "Week Saturday"
      }
    }
  }
}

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

variable "resource_group_id" {
  type = string
}

variable "location" {
  description = "Azure region of the existing Container Apps environment."
  type        = string
}

variable "environment_id" {
  type = string
}

resource "azapi_resource" "sandbox_group" {
  type      = "Microsoft.App/sandboxGroups@2026-07-01"
  name      = var.name
  parent_id = var.resource_group_id
  location  = var.location

  body = {
    properties = {
      environmentId = var.environment_id
    }
  }
}

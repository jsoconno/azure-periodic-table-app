terraform {
  required_providers {
    azapi = {
      source  = "Azure/azapi"
      version = "~> 2.0"
    }
  }
}

variable "actionGroupId" {
  type = string
}

variable "name" {
  type = string
}

variable "virtualMachineId" {
  type = string
}

variable "parent_id" {
  description = "Full Azure resource ID of the parent resource or resource group."
  type        = string
}

resource "azapi_resource" "example" {
  type      = "Microsoft.Insights/metricAlerts@2026-01-01"
  name      = var.name
  parent_id = var.parent_id
  location  = "global"

  body = {
    properties = {
      description = "Alert on sustained high CPU for one VM."
      severity    = 2
      enabled     = true
      scopes = [
        var.virtualMachineId
      ]
      evaluationFrequency = "PT5M"
      windowSize          = "PT15M"
      criteria = {
        "odata.type" = "Microsoft.Azure.Monitor.SingleResourceMultipleMetricCriteria"
        allOf = [
          {
            criterionType   = "StaticThresholdCriterion"
            name            = "highCpu"
            metricNamespace = "Microsoft.Compute/virtualMachines"
            metricName      = "Percentage CPU"
            operator        = "GreaterThan"
            threshold       = 90
            timeAggregation = "Average"
          }
        ]
      }
      actions = [
        {
          actionGroupId = var.actionGroupId
        }
      ]
    }
  }
}

variable "alert_email" {
  type = string
}

resource "azurerm_monitor_action_group" "main" {
  name                = "ag-${local.naming_suffix}"
  resource_group_name = azurerm_resource_group.main.name
  short_name          = "ops"

  email_receiver {
    name                    = "operations"
    email_address           = var.alert_email
    use_common_alert_schema = true
  }
}

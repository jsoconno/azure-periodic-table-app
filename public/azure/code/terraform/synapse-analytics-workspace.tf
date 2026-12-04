variable "administrator_password" {
  type      = string
  sensitive = true
}

resource "azurerm_synapse_workspace" "main" {
  name                                 = "synw-${local.naming_suffix}"
  resource_group_name                  = azurerm_resource_group.main.name
  location                             = azurerm_resource_group.main.location
  storage_data_lake_gen2_filesystem_id = azurerm_storage_data_lake_gen2_filesystem.main.id
  sql_administrator_login              = "sqladminuser"
  sql_administrator_login_password     = var.administrator_password

  identity {
    type = "SystemAssigned"
  }

  tags = var.tags
}

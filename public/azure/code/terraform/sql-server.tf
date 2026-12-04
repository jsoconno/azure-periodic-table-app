variable "administrator_password" {
  type      = string
  sensitive = true
}

resource "azurerm_mssql_server" "main" {
  name                         = "sql-${local.naming_suffix}"
  resource_group_name          = azurerm_resource_group.main.name
  location                     = azurerm_resource_group.main.location
  version                      = "12.0"
  administrator_login          = "missadministrator"
  administrator_login_password = var.administrator_password
  minimum_tls_version          = "1.2"

  azuread_administrator {
    login_username = "AzureAD Admin"
    object_id      = "00000000-0000-0000-0000-000000000000"
  }

  tags = var.tags
}

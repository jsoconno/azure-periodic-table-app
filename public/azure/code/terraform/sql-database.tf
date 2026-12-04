resource "azurerm_mssql_database" "main" {
  name      = "sqldb-${local.naming_suffix}"
  server_id = azurerm_mssql_server.main.id
  sku_name  = "S0"
  tags      = var.tags
}

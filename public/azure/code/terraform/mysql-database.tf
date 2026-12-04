resource "azurerm_mysql_flexible_database" "main" {
  name                = "mysqldb-${local.naming_suffix}"
  resource_group_name = azurerm_resource_group.main.name
  server_name         = azurerm_mysql_flexible_server.main.name
  charset             = "utf8mb4"
  collation           = "utf8mb4_unicode_ci"

  lifecycle {
    prevent_destroy = true
  }
}

resource "azurerm_postgresql_flexible_server_database" "main" {
  name      = "psqldb-${local.naming_suffix}"
  server_id = azurerm_postgresql_flexible_server.main.id
  charset   = "UTF8"
  collation = "en_US.utf8"

  lifecycle {
    prevent_destroy = true
  }
}

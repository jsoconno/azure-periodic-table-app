resource "azurerm_app_service_environment_v3" "main" {
  name                = "ase-${local.naming_suffix}"
  resource_group_name = azurerm_resource_group.main.name
  subnet_id           = azurerm_subnet.main.id

  internal_load_balancing_mode = "Web, Publishing"

  tags = var.tags
}

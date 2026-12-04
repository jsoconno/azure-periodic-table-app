variable "sku_name" {
  description = "Supported SKU for this account kind and region."
  type        = string
}

resource "azurerm_cognitive_account" "main" {
  name                = "spch-${local.naming_suffix}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  kind                = "SpeechServices"

  sku_name = var.sku_name

  tags = var.tags
}

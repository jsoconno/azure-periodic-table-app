variable "system_node_vm_size" {
  description = "A supported system node VM size in the target region."
  type        = string
}

resource "azurerm_kubernetes_cluster" "main" {
  name                = "aks-${local.naming_suffix}"
  location            = azurerm_resource_group.main.location
  resource_group_name = azurerm_resource_group.main.name
  dns_prefix          = "exampleaks1"

  default_node_pool {
    name       = "system"
    node_count = 1
    vm_size    = var.system_node_vm_size
  }

  identity {
    type = "SystemAssigned"
  }

  tags = var.tags
}

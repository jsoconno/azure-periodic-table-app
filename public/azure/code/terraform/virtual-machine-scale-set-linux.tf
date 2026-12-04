variable "ssh_public_key" {
  type = string
}

resource "azurerm_linux_virtual_machine_scale_set" "main" {
  name                = "vmss-${local.naming_suffix}"
  resource_group_name = azurerm_resource_group.main.name
  location            = azurerm_resource_group.main.location
  sku                 = "Standard_F2"
  instances           = 1
  admin_username      = "adminuser"

  admin_ssh_key {
    username   = "adminuser"
    public_key = var.ssh_public_key
  }

  source_image_reference {
    publisher = "Canonical"
    offer     = "0001-com-ubuntu-server-jammy"
    sku       = "22_04-lts"
    version   = "latest"
  }

  os_disk {
    storage_account_type = "Standard_LRS"
    caching              = "ReadWrite"
  }

  network_interface {
    name    = "vmss-${local.naming_suffix}"
    primary = true

    ip_configuration {
      name      = "vmss-${local.naming_suffix}"
      primary   = true
      subnet_id = azurerm_subnet.internal.id
    }
  }
}
terraform {
  required_version = ">= 1.5.0"

  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 4.0"
    }
  }
}
provider "docker" {}

locals {
  user     = "travel_user"
  password = "password"
  database = "travel"
}


module "network" {
  source = "../../modules/network"
}
module "backend" {
  source = "../../modules/backend"

  network           = module.network.network
  postgres_user     = local.user
  postgres_password = local.password
  postgres_database = local.database

  depends_on = [module.database]
}

module "frontend" {
  source = "../../modules/frontend"

  network = module.network.network

  depends_on = [module.backend]
}

module "proxy" {
  source = "../../modules/proxy"

  network = module.network.network

  depends_on = [module.frontend, module.backend]
}

module "database" {
  source = "../../modules/database"

  network = module.network.network

  postgres_user     = local.user
  postgres_password = local.password
  postgres_database = local.database
}


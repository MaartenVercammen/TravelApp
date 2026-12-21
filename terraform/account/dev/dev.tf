provider "docker" {}

terraform {
  required_version = ">= 1.5.0"

  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 4.0"
    }
  }
}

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
  database          = module.database.db_container
  postgres_user     = local.user
  postgres_password = local.password
  postgres_database = local.database
}

module "frontend" {
  source = "../../modules/frontend"

  network = module.network.network
  backend = module.backend.backend
}

module "database" {
  source = "../../modules/database"

  postgres_user     = local.user
  postgres_password = local.password
  postgres_database = local.database
}


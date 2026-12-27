terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 4.0"
    }
  }
}

locals {
  backend_context = "${path.module}/../../../TravelMT"
}

resource "docker_image" "backend" {
  name         = "travel-backend:local"
  keep_locally = true

  build {
    context    = local.backend_context
    dockerfile = "Dockerfile"
  }

  triggers = {
    source = sha1(join("", [
      for file in fileset(local.backend_context, "**") :
      filesha1("${local.backend_context}/${file}")
      if !startswith(file, "target/")
    ]))
  }
}

resource "docker_container" "backend" {
  name    = "travel-backend"
  image   = docker_image.backend.image_id
  restart = "unless-stopped"

  env = [
    "SPRING_DATASOURCE_URL=jdbc:postgresql://travel-postgres:5432/${var.postgres_database}",
    "SPRING_DATASOURCE_USERNAME=${var.postgres_user}",
    "SPRING_DATASOURCE_PASSWORD=${var.postgres_password}",
    "SPRING_JPA_HIBERNATE_DDL_AUTO=update",
  ]

  ports {
    internal = 8080
    external = var.backend_port
    ip       = "127.0.0.1"
  }

  networks_advanced {
    name = var.network

    aliases = ["travel-api"]
  }
}

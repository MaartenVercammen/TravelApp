terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 4.0"
    }
  }
}

locals {
  frontend_context = "${path.module}/../../../TravelFE"
}

resource "docker_image" "frontend" {
  name         = "travel-frontend:local"
  keep_locally = true

  build {
    context    = local.frontend_context
    dockerfile = "Dockerfile"
  }

  triggers = {
    source = sha1(join("", [
      for file in fileset(local.frontend_context, "**") :
      filesha1("${local.frontend_context}/${file}")
      if !startswith(file, "node_modules/") && !startswith(file, "dist/") && !startswith(file, ".angular/")
    ]))
  }
}

resource "docker_container" "frontend" {
  name    = "travel-frontend"
  image   = docker_image.frontend.image_id
  restart = "unless-stopped"

  ports {
    internal = 80
    external = var.frontend_port
    ip       = "127.0.0.1"
  }

  networks_advanced {
    name = var.network
  }
}
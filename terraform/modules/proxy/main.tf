terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 4.0"
    }
  }
}

resource "docker_image" "nginx" {
  name         = "nginx"
  keep_locally = false
}

resource "docker_container" "nginx" {
  image = docker_image.nginx.image_id
  name  = "travel-proxy"

  volumes {
    host_path      = abspath("${path.module}/config/nginx.conf")
    container_path = "/etc/nginx/nginx.conf"
    read_only      = true
  }

  ports {
    internal = 80
    external = 80
  }

  networks_advanced {
    name = var.network
  }
}
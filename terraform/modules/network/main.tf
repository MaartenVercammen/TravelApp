terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 4.0"
    }
  }
}

resource "docker_network" "travel_app" {
  name = "travel-app"
}
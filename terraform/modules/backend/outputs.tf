output "backend_url" {
  description = "Direct URL for the Spring Boot API."
  value       = "http://localhost:${var.backend_port}/api"
}

output "backend" {
  value = docker_container.backend.name
}
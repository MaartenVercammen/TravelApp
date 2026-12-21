output "frontend_url" {
  description = "URL for the Angular frontend."
  value       = module.frontend.frontend_url
}

output "backend_url" {
  description = "Direct URL for the Spring Boot API."
  value       = module.backend.backend_url
}
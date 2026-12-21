variable "backend_port" {
  description = "Host port used to access the Spring Boot API directly."
  type        = number
  default     = 8080
}

variable "network" {
  description = "Network used"
  type        = string
}

variable "database" {
  description = "Database the backend connects to"
  type        = string
}

variable "postgres_database" {
  description = "Name of the PostgreSQL database."
  type        = string
  default     = "travelapp"
}

variable "postgres_user" {
  description = "PostgreSQL application user."
  type        = string
  default     = "travelapp"
}

variable "postgres_password" {
  description = "PostgreSQL application password; the default is for local development only."
  type        = string
  sensitive   = true
  default     = "travel-local-password"
}
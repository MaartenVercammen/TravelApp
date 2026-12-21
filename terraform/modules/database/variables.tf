variable "postgres_database" {
  description = "Name of the PostgreSQL database."
  type        = string
  default     = "travelapp"
}

variable "network" {
  description = "Docker network used by the database container."
  type        = string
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
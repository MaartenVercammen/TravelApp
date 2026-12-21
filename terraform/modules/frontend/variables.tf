variable "frontend_port" {
  description = "Host port used to access the Angular frontend."
  type        = number
  default     = 8080
}

variable "network" {
  description = "Network used"
  type        = string
}

variable "backend" {
  description = "Backend to connect to"
  type        = string
}
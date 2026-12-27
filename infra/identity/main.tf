terraform {
  required_version = ">= 1.6, < 2.0"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
  }
}

variable "account_id" {
  type      = string
  sensitive = true
  validation {
    condition     = can(regex("^[0-9]{12}$", var.account_id))
    error_message = "Provide the expected AWS account ID."
  }
}

variable "github_subject" {
  type = string
  validation {
    condition     = can(regex("^repo:Vedric@[0-9]+/atlas-ai-engineering@[0-9]+:ref:refs/heads/main$", var.github_subject))
    error_message = "Only the immutable Atlas main subject is accepted."
  }
}

provider "aws" {
  region              = "us-east-2"
  allowed_account_ids = [var.account_id]
}

resource "aws_iam_openid_connect_provider" "github" {
  url            = "https://token.actions.githubusercontent.com"
  client_id_list = ["sts.amazonaws.com"]

  lifecycle {
    prevent_destroy = true
  }
}

# Identity probe only. Do not attach deployment policies to this role.
resource "aws_iam_role" "probe" {
  name                 = "AtlasGitHubIdentityProbe"
  max_session_duration = 3600
  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Action    = "sts:AssumeRoleWithWebIdentity"
      Principal = { Federated = aws_iam_openid_connect_provider.github.arn }
      Condition = {
        StringEquals = {
          "token.actions.githubusercontent.com:aud" = "sts.amazonaws.com"
          "token.actions.githubusercontent.com:sub" = var.github_subject
        }
      }
    }]
  })
}

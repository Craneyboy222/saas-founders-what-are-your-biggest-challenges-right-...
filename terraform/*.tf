provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "app_bucket" {
  bucket = "enterprise-app-bucket"
  acl    = "private"
}

resource "aws_rds_cluster" "app_db" {
  cluster_identifier      = "app-db-cluster"
  engine                  = "aurora-postgresql"
  master_username         = "master"
  master_password         = "${var.master_password}"
  backup_retention_period = 7
  preferred_backup_window = "07:00-09:00"
}

resource "aws_ec2_instance" "app_instance" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"

  tags = {
    Name = "EnterpriseAppInstance"
  }
}

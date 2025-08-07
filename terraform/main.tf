provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "app_bucket" {
  bucket = "enterprise-app-bucket"
  acl    = "private"
}

resource "aws_rds_instance" "app_database" {
  allocated_storage    = 20
  engine               = "postgres"
  instance_class       = "db.t2.micro"
  name                 = "appdb"
  username             = "postgres_user"
  password             = "postgres_password"
  parameter_group_name = "default.postgres9.6"
  skip_final_snapshot  = true
}
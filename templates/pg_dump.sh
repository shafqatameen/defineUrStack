#!/bin/bash
# pg_dump cron job for {{DB_NAME}}
# To run daily, add to crontab: 0 2 * * * /path/to/pg_dump.sh

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_FILE="/backup/{{DB_NAME}}_$TIMESTAMP.sql"

PGPASSWORD="{{DB_PASS}}" pg_dump -U {{DB_USER}} -h localhost -p 5432 {{DB_NAME}} > $BACKUP_FILE

# Optionally upload to S3 (requires AWS CLI configured)
# aws s3 cp $BACKUP_FILE s3://{{S3_BUCKET_NAME}}/db_backups/

echo "Backup completed: $BACKUP_FILE"

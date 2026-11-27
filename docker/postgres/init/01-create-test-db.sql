-- Our SQL script creates the testing database automatically.
-- We don't need to manually create it every time we start Docker.
-- Note that these initialization scripts only run when the PostgreSQL data directory is empty. If you later change the script, 
-- it won't automatically recreate databases in an existing volume.

CREATE DATABASE hr_leave_test 
OWNER hr_leave_app;
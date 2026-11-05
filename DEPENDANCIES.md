BACKEND:
 - PHP
     - Download from windows.php.net/download
     - Click ZIP under x64 Thread safe
     - Extract everything in the zip to C:\php (create a new folder)
     - Search "edit environment variables for your account" from start menu
     - Click new and add C:\php
 
  - SQLITE
     - In C:\php, find "php.ini-development" file
     - Make a copy and rename to php.ini
     - In php.ini un-comment the following lines:
       ;extension_dir = "ext"
       ;extension=pdo_sqlite
       ;extension=sqlite3

  FRONTEND:
  - NODE.JS
     - Download from nodejs.org, download the LTS version
     - From the frontend folder run "npm install" in the terminal

  To set up the backend:
  php Backend/Database/init.php   from the project folder in the terminal
  php Backend/Database/seed.php   ""                                    ""

# VolunteerMatch (KV6014 Group Assignment)
VolunteerMatch is a volunteering app that helps young adults find volunteering opportunities, as a prototype we focused on the volunteer side and currently covers the following features:

- User account creation and login.
- Opportunity discovering and searching.
- Profile management where the user can edit their details.
- Availability where the user can pick dates they are free.

The opportunities available are fake and have been uploaded to the database beforehand for testing.

## Prerequisites

- [Node.js](https://nodejs.org/) (includes `npm`)
- [PHP](https://www.php.net/downloads) 8.0 or later (this guide assumes it's installed in `C:\php`)
- SQLite support for PHP:
  1. In `C:\php`, find the `php.ini-development` file
  2. Make a copy and rename it to `php.ini`
  3. Open `php.ini` and uncomment (remove the `;` from) these lines:

     ```ini
     extension_dir = "ext"
     extension=pdo_sqlite
     extension=sqlite3
     ```

Check your versions:

```bash
node -v
npm -v
php -v
```

Check that SQLite is enabled (you should see `pdo_sqlite` and `sqlite3`):

```bash
php -m | findstr -i sqlite
```

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/SameerUH/KV6014-Computing-group-project.git
cd KV6014-Computing-group-project
```

### 2. Start the PHP backend

From the project root:

```bash
cd Backend
php -S localhost:8000
```

Keep this terminal open.

### 3. Install and run the frontend

In a second terminal, from the project root:

```bash
cd Frontend
npm install
npm run dev
```

The app will be available at the URL shown in the terminal.
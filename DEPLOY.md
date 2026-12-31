# Deploying the shop for free

| Part | Runs on |
|---|---|
| React client | Render static site |
| Django API | Render web service, from `server/Dockerfile` |
| Postgres | Neon |
| Product images | Cloudinary |

`render.yaml` describes both Render services. Render deploys `main` after the CI checks pass.

## First time

1. **Neon**: create a project in the Frankfurt region, click **Connect** and copy the connection string. It starts with `postgresql://` and contains the database password, so keep it private.
2. **Cloudinary**: create an account and copy the API environment variable. Use only the part starting with `cloudinary://`.
3. **Render**: choose New > Blueprint and pick this repository and the `main` branch. Paste the two values above as `DATABASE_URL` and `CLOUDINARY_URL`.

The first start creates the tables and loads the demo products. It leaves a shop that already has products alone.

If the client build stops with `API_ORIGIN: parameter not set`, set `API_ORIGIN` on `elem-shop` to the address of `elem-shop-api`, such as `https://elem-shop-api.onrender.com`, and deploy it again.

## Create an admin

Render's free plan has no shell, so run this on your own computer. It needs the Python environment from the [README](README.md#run-it-locally).

Open a new terminal in the project folder, so no local settings are left over, and run:

```sh
cd server
read -rs DATABASE_URL && export DATABASE_URL
```

Paste the Neon connection string and press Enter. Nothing shows as you paste. Then create the admin:

```sh
DEBUG=1 .venv/bin/python manage.py createsuperuser
```

Enter the same email address as the username and the email, and choose a strong password, because the login page is public. When it has finished, close the terminal so it forgets the connection string.

Log in on the shop, or at `/admin/` on the API's address.

## Good to know

- The API sleeps after 15 minutes without visitors and takes about a minute to wake. The shop shows a notice while it does.
- `/api/health/` answers without using the database.

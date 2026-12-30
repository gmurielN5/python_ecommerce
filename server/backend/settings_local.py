"""Settings for running without Docker/Postgres: uses a local SQLite copy."""
import os

os.environ.setdefault('DEBUG', '1')

from .settings import *  # noqa: E402,F401,F403
from .settings import BASE_DIR  # noqa: E402

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / os.getenv('SQLITE_FILE', 'db.local.sqlite3'),
    }
}

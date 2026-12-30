# Use an official Python runtime as a parent image
FROM python:3.11-slim

# Set the working directory inside the container
WORKDIR /app

# Copy the requirements file and install any dependencies
COPY requirements.txt /app/
RUN pip install --upgrade pip && pip install -r requirements.txt

# Copy the rest of the application code
COPY . /app/

# Apply database migrations, then start the server. One worker with threads
# keeps memory within the limit set in docker-compose.yml.
CMD ["sh", "-c", "python manage.py migrate && exec gunicorn backend.wsgi:application --bind 0.0.0.0:8000 --workers 1 --threads 4 --access-logfile -"]

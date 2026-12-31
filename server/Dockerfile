# Use an official Python runtime as a parent image
FROM python:3.11-slim

# Set the working directory inside the container
WORKDIR /app

# Copy the requirements file and install any dependencies
COPY requirements.txt /app/
RUN pip install --upgrade pip && pip install -r requirements.txt

# Copy the rest of the application code
COPY . /app/

# Collect the admin's CSS. DEBUG only avoids needing the secret key here.
RUN DEBUG=1 python manage.py collectstatic --noinput

CMD ["./start.sh"]

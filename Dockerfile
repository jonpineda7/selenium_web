FROM python:3.9

ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1
RUN mkdir /code

RUN apt-get update \
    && apt-get install g++ -y \
    && apt-get install gcc -y \
    && apt-get install unixodbc -y \
    && apt-get install unixodbc-dev -y \
    && apt-get install --reinstall build-essential -y
	
COPY ./requirements.txt /code/requirements.txt

# runs virtual env
RUN python3 -m venv env

RUN pip install -r /code/requirements.txt


# Copying all source code files into container
COPY ./ /code

WORKDIR /code

# Runs necessary django commands
RUN python manage.py collectstatic --noinput

EXPOSE 8000

CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
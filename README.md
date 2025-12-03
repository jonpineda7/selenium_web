**En Mac**
```
 /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
 
 brew install postgresql

 pip install psycopg2

```

**Se debe crear el virtual environment**
python3 -m venv myenv

**Se debe activar**
```
source myenv/bin/activate  # for Linux/Mac

myenv\Scripts\activate.bat  # for Windows
```

**Es necesario instalar DJANGO**:

```pipenv install django```

```pipenv shell```

**Luego se debe ejecutar:**

```python3 manage.py collectstatic```

**Se deben instalar las dependencias:**
```pip3 install -r requirements.txt```

**Para levantar el proyecto se debe ejecutar:**

```python3 manage.py runserver```



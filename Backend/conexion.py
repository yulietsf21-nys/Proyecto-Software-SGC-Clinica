import os
import psycopg2
from psycopg2 import Error


def conectar_db():
    try:
        database_url = os.getenv("DATABASE_URL")
        if database_url:
            conexion = psycopg2.connect(database_url)
        else:
            conexion = psycopg2.connect(
                database=os.getenv("DB_NAME", "db_sgco"),
                user=os.getenv("DB_USER", "postgres"),
                password=os.getenv("DB_PASSWORD", "1234"),
                host=os.getenv("DB_HOST", "localhost"),
                port=os.getenv("DB_PORT", "5432")
            )

        print("¡Conexión exitosa a la base de datos!")
        return conexion

    except Error as e:
        print(f"Error al conectar a PostgreSQL: {e}")
        return None


if __name__ == "__main__":
    conectar_db()
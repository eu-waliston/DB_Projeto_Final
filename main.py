import requests
import pandas as pd
from sqlalchemy import create_engine
from sqlalchemy_utils import database_exists, create_database

# https://api.jikan.moe/v4/anime
def busca_dados():
    lista_ceps = ['97105900', '01153000']
    lista_enderecos = []
    for cep in lista_ceps:
        url = f'https://viacep.com.br/ws/{cep}/json'
        req = requests.get(url, timeout=3)
        enderecos = req.json()
        lista_enderecos.append([enderecos["cep"], enderecos["logradouro"], enderecos["uf"]])

        df_enderecos = pd.DataFrame(lista_enderecos, columns=["cep", "logradouro", "uf"])

        db_connection = 'mysql+pymysql://root:40028922@localhost:3306/enderecos'

        if not database_exists(db_connection):
            create_database(db_connection);

        db_connection = create_engine(db_connection)
        df_enderecos.to_sql(con=db_connection, name='enderecos', if_exists='append', index=False)
        print("Dados Salvos com sucesso")


if __name__ == "__main__":
    busca_dados()

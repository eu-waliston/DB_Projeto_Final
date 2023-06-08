import requests
import pandas as pd
from sqlalchemy import create_engine
from sqlalchemy_utils import database_exists, create_database

def busca_dados():
    url = 'https://api.jikan.moe/v4/anime'
    req = requests.get(url, timeout=3)
    animes = req.json()
    

if __name__ == "__main__":
    busca_dados()
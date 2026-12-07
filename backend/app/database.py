from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from app.config import settings


def make_engine():
    if not settings.database_url:
        raise RuntimeError('DATABASE_URL is not configured. Mock routes do not require a database.')
    if not settings.database_url.startswith('postgresql+psycopg://'):
        raise ValueError('Use a postgresql+psycopg:// DATABASE_URL.')
    return create_engine(settings.database_url, pool_pre_ping=True)


def make_session_factory(engine):
    return sessionmaker(bind=engine, expire_on_commit=False)

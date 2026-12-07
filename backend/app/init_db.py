"""Explicit development-only creation of missing tables. Never called at startup."""
import argparse
from app.database import make_engine
from app.models.entities import Base


def main():
    parser = argparse.ArgumentParser(description='Create missing SentinelAI development tables. Does not migrate existing tables.')
    parser.add_argument('--confirm-development', action='store_true', required=True)
    parser.parse_args()
    engine = make_engine()
    try:
        Base.metadata.create_all(engine)
        print('Missing development tables created. Existing schemas were not migrated.')
    finally:
        engine.dispose()


if __name__ == '__main__':
    main()

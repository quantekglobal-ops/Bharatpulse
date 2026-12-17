"""Command line tasks.

Create a Super Admin or Admin (the password is asked for, not typed on the command line):
    python -m app.cli create-admin --name "Your Name" --email you@example.com --mobile 9848012345
"""

import argparse
import getpass
import sys

from fastapi import HTTPException
from pydantic import ValidationError

from app.core.database import SessionLocal
from app.schemas.user import MIN_PASSWORD_LENGTH, UserInput
from app.services import user_service


def create_admin(args: argparse.Namespace) -> int:
    password = getpass.getpass(f"Password (at least {MIN_PASSWORD_LENGTH} characters): ")
    if password != getpass.getpass("Repeat password: "):
        print("The passwords do not match.", file=sys.stderr)
        return 1
    try:
        data = UserInput(name=args.name, email=args.email, mobile=args.mobile, role=args.role, password=password)
    except ValidationError as error:
        for problem in error.errors():
            print(f"{'.'.join(map(str, problem['loc']))}: {problem['msg']}", file=sys.stderr)
        return 1
    with SessionLocal() as db:
        try:
            user = user_service.create_user(db, data)
        except HTTPException as error:
            print(error.detail, file=sys.stderr)
            return 1
    print(f"Created {user.role} {user.email} (id {user.id}).")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(prog="python -m app.cli")
    commands = parser.add_subparsers(dest="command", required=True)
    create = commands.add_parser("create-admin", help="Add a Super Admin or Admin, who can sign in to the Admin Panel")
    create.add_argument("--name", required=True)
    create.add_argument("--email", required=True)
    create.add_argument("--mobile", required=True, help="10 digits, e.g. 9848012345")
    create.add_argument("--role", choices=["superadmin", "admin"], default="superadmin")
    create.set_defaults(handler=create_admin)
    args = parser.parse_args()
    return args.handler(args)


if __name__ == "__main__":
    sys.exit(main())

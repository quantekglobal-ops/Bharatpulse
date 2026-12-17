"""Every error answers {"success": false, "message": "..."}; the Admin Panel shows "message" as it is.

Validation errors (422) also list each problem under "errors". Unexpected errors are logged and answer a
plain 500 message: no stack trace or SQL reaches the client.
"""

import logging

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException as StarletteHTTPException

logger = logging.getLogger("app.errors")

# Pydantic starts the messages of custom checks with this.
_VALUE_ERROR = "Value error, "


def _problem(error: dict) -> dict:
    location = [str(part) for part in error.get("loc", []) if part not in ("body", "query", "path")]
    message = str(error.get("msg", "is not valid")).removeprefix(_VALUE_ERROR)
    return {"field": ".".join(location) or None, "message": message}


def error_body(message: str, **extra: object) -> dict:
    return {"success": False, "message": message, **extra}


def register_error_handlers(app: FastAPI) -> None:
    @app.exception_handler(StarletteHTTPException)
    async def http_error(_: Request, exc: StarletteHTTPException) -> JSONResponse:
        message = exc.detail if isinstance(exc.detail, str) else "The request failed."
        return JSONResponse(status_code=exc.status_code, content=error_body(message), headers=getattr(exc, "headers", None))

    @app.exception_handler(RequestValidationError)
    async def validation_error(_: Request, exc: RequestValidationError) -> JSONResponse:
        problems = [_problem(error) for error in exc.errors()]
        if problems:
            first = problems[0]
            message = f"{first['field']}: {first['message']}" if first["field"] else first["message"]
        else:
            message = "The request is not valid."
        return JSONResponse(status_code=422, content=error_body(message, errors=problems))


def catch_unexpected_errors(app: FastAPI) -> None:
    """Turns an unexpected error into a plain 500. Add it before CORSMiddleware, so CORS wraps it: the answer then
    carries the CORS headers, and the Admin Panel shows the 500's message instead of "cannot be reached"."""

    @app.middleware("http")
    async def unexpected_error(request: Request, call_next):
        try:
            return await call_next(request)
        except Exception as exc:
            logger.exception("Unhandled error on %s %s", request.method, request.url.path, exc_info=exc)
            return JSONResponse(status_code=500, content=error_body("Something went wrong on the server. Please try again."))

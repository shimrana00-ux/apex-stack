"""Small, testable publishing core for the local X Poster utility."""
from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass(frozen=True)
class Credentials:
    api_key: str
    api_secret: str
    access_token: str
    access_token_secret: str

    @classmethod
    def from_environment(cls, environ: dict[str, str]) -> "Credentials":
        names = ("API_KEY", "API_SECRET", "ACCESS_TOKEN", "ACCESS_TOKEN_SECRET")
        values = {name: environ.get(name, "").strip() for name in names}
        missing = [name for name, value in values.items() if not value]
        if missing:
            raise ValueError("Missing configuration: " + ", ".join(missing))
        return cls(
            api_key=values["API_KEY"],
            api_secret=values["API_SECRET"],
            access_token=values["ACCESS_TOKEN"],
            access_token_secret=values["ACCESS_TOKEN_SECRET"],
        )


def normalize_post(text: str) -> str:
    if not isinstance(text, str):
        raise ValueError("Post text must be text.")
    normalized = text.strip()
    if not normalized:
        raise ValueError("Write something before publishing.")
    return normalized


def create_client(credentials: Credentials) -> Any:
    """Create an X API v2 client using user-context OAuth 1.0a credentials."""
    import tweepy

    return tweepy.Client(
        consumer_key=credentials.api_key,
        consumer_secret=credentials.api_secret,
        access_token=credentials.access_token,
        access_token_secret=credentials.access_token_secret,
    )


def publish_post(client: Any, text: str) -> str:
    """Publish one post and return its ID; API errors are left to the caller."""
    normalized = normalize_post(text)
    response = client.create_tweet(text=normalized)
    data = getattr(response, "data", None) or {}
    post_id = data.get("id") if isinstance(data, dict) else None
    if not post_id:
        raise RuntimeError("X did not return a post ID. Check the developer console before retrying.")
    return str(post_id)

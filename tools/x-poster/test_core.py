import unittest
from types import SimpleNamespace

from core import Credentials, normalize_post, publish_post


class FakeClient:
    def __init__(self, response=None):
        self.response = response or SimpleNamespace(data={"id": "987654321"})
        self.calls = []

    def create_tweet(self, **kwargs):
        self.calls.append(kwargs)
        return self.response


class XPosterCoreTests(unittest.TestCase):
    def test_credentials_require_all_four_values(self):
        with self.assertRaisesRegex(ValueError, "ACCESS_TOKEN_SECRET"):
            Credentials.from_environment({"API_KEY": "a", "API_SECRET": "b", "ACCESS_TOKEN": "c"})

    def test_credentials_trim_whitespace(self):
        credentials = Credentials.from_environment({
            "API_KEY": " a ", "API_SECRET": " b ",
            "ACCESS_TOKEN": " c ", "ACCESS_TOKEN_SECRET": " d ",
        })
        self.assertEqual(credentials.api_key, "a")
        self.assertEqual(credentials.access_token_secret, "d")

    def test_normalize_post_trims_edges(self):
        self.assertEqual(normalize_post("  Hello X  \n"), "Hello X")

    def test_normalize_post_rejects_blank(self):
        with self.assertRaises(ValueError):
            normalize_post("  \n  ")

    def test_publish_sends_normalized_text_and_returns_id(self):
        client = FakeClient()
        post_id = publish_post(client, "  Hello X  ")
        self.assertEqual(post_id, "987654321")
        self.assertEqual(client.calls, [{"text": "Hello X"}])

    def test_publish_rejects_missing_response_id(self):
        client = FakeClient(SimpleNamespace(data={}))
        with self.assertRaisesRegex(RuntimeError, "did not return a post ID"):
            publish_post(client, "Hello X")


if __name__ == "__main__":
    unittest.main()

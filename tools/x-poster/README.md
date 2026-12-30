# Eleanor Ridge X Poster

A local Streamlit utility for composing and publishing a single post through the user's own X developer application.

## Requirements

- Python 3.10 or newer
- An X developer application with the required user-context permissions
- Valid credentials and whatever API access or credits X currently requires for the account

X platform access, pricing, rate limits, authentication support and API policies can change. Confirm current requirements in the [X Developer Console](https://developer.x.com/) before relying on this utility. This repository intentionally does not make claims about free-tier availability or future OAuth retirement dates.

## Run locally

```bash
cd tools/x-poster
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\\Scripts\\activate
pip install -r requirements.txt
cp .env.example .env
```

Fill the four variables in the local `.env` file, then run:

```bash
streamlit run app.py
```

The app reads credentials from process environment variables or the local `.env` file. It does not provide a credential form, write credentials to application storage, or send credentials to Eleanor Ridge. Keep `.env` private and never commit it. Rotate credentials immediately if they are exposed.

## Behavior and limitations

- Uses Tweepy with the X API v2 client and user-context OAuth 1.0a credentials.
- Requires an explicit confirmation before sending a post.
- Displays a simple Unicode character count; X performs its own weighted-length validation.
- Does not schedule posts, upload media, publish threads, store post history, or provide cloud sync.
- Does not guarantee delivery or deduplicate a request after a timeout. If the result is ambiguous, check the X account before retrying to avoid duplicates.
- A successful API response means X returned a post ID; it is not a guarantee of reach, engagement or business results.

## Tests

```bash
python -m unittest discover -s . -p 'test_*.py' -v
```

The tests use a fake client and do not make network requests or require real credentials.

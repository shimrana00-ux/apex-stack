from __future__ import annotations

import os
from pathlib import Path

import streamlit as st
from dotenv import load_dotenv

from core import Credentials, create_client, normalize_post, publish_post

APP_DIR = Path(__file__).resolve().parent
load_dotenv(APP_DIR / ".env", override=False)

st.set_page_config(page_title="Eleanor Ridge · X Poster", page_icon="✳", layout="centered")
st.markdown(
    """
    <style>
    .block-container { max-width: 760px; padding-top: 3rem; }
    [data-testid="stAppViewContainer"] { background: radial-gradient(ellipse at 85% 0%, #18314a 0, transparent 42%), #080d18; }
    [data-testid="stHeader"] { background: transparent; }
    h1 { letter-spacing: -.045em; }
    .eyebrow { color: #64e6ff; font-size: .72rem; font-weight: 800; letter-spacing: .18em; }
    .hint { color: #9aacc5; font-size: .88rem; }
    </style>
    """,
    unsafe_allow_html=True,
)

st.markdown('<div class="eyebrow">ELEANOR RIDGE · LOCAL UTILITY</div>', unsafe_allow_html=True)
st.title("X Poster")
st.markdown("Compose and publish a single post through your own X developer credentials.")
st.info(
    "Credentials are read from this computer's environment or the local .env file. "
    "They are not entered into the page, saved by this app, or sent to Eleanor Ridge. "
    "Publishing sends the post text and your API-authorized request to X."
)

post_text = st.text_area(
    "Post text",
    height=190,
    placeholder="Write your post…",
    help="The counter is a simple character count. X applies its own weighted-length rules and makes the final validation decision.",
)
count = len(post_text)
st.caption(f"{count:,} characters · X performs final length validation")

try:
    credentials = Credentials.from_environment(dict(os.environ))
    configured = True
except ValueError as exc:
    configured = False
    st.warning(f"Credentials are not configured ({exc}). Add the four values to a local .env file using .env.example.")

with st.form("publish-form", clear_on_submit=False):
    confirm = st.checkbox("I understand this will publish publicly from my X account.")
    submitted = st.form_submit_button("Publish to X", type="primary", use_container_width=True, disabled=not configured)

if submitted:
    if not confirm:
        st.error("Confirm the public posting action before continuing.")
    else:
        try:
            normalized = normalize_post(post_text)
            client = create_client(credentials)
            with st.spinner("Sending post to X…"):
                post_id = publish_post(client, normalized)
            st.success("X returned a post ID. The publishing request succeeded.")
            st.link_button("Open post on X", f"https://x.com/i/web/status/{post_id}")
        except Exception as exc:
            # Do not print credentials, request headers, or environment values.
            st.error(f"Publishing failed: {type(exc).__name__}: {exc}")
            st.caption("Check app permissions, user-context credentials, API access and available credits in the X Developer Console. Avoid retrying until you confirm whether X created the post.")

st.divider()
st.markdown("**Local-first by design**")
st.markdown(
    '<p class="hint">This utility has no Eleanor Ridge account system, analytics, scheduler, cloud storage, or payment flow. '
    'It does not guarantee delivery or prevent duplicate posts after an ambiguous network failure.</p>',
    unsafe_allow_html=True,
)

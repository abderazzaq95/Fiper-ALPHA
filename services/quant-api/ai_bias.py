"""Real AI classification of market headlines using Claude.

Unlike mock_data.py, this module makes an actual Anthropic API call —
it's the one piece of the demo that is genuinely "live", even though the
input headlines are sample data. Swap the headline source for a real
news feed later; this function doesn't need to change.
"""
import json
import os

from anthropic import Anthropic
from dotenv import load_dotenv

load_dotenv()

MODEL = "claude-sonnet-5"
_client = None

SYSTEM_PROMPT = """You are a market-intelligence engine for Fiper Alpha, a trading insights product.
Given one news headline and the asset it relates to, assess its likely market impact.

Respond ONLY in valid JSON, no markdown, no extra text:
{
  "impact": "high" | "medium" | "low",
  "sentiment": "positive" | "neutral" | "negative",
  "bias": "bullish" | "bearish" | "neutral",
  "explanation": "one short plain-language sentence a non-expert trader can understand"
}"""


def _get_client() -> Anthropic:
    global _client
    if _client is None:
        api_key = os.getenv("ANTHROPIC_API_KEY", "")
        if not api_key:
            raise RuntimeError("ANTHROPIC_API_KEY is missing")
        _client = Anthropic(api_key=api_key)
    return _client


def score_headline(asset: str, headline: str) -> dict:
    client = _get_client()
    message = client.messages.create(
        model=MODEL,
        max_tokens=300,
        system=SYSTEM_PROMPT,
        messages=[{
            "role": "user",
            "content": f"Asset: {asset}\nHeadline: {headline}",
        }],
    )
    raw = message.content[0].text.strip()
    if raw.startswith("```"):
        raw = raw.strip("`").split("\n", 1)[-1]
    return json.loads(raw)


def score_headlines(items: list[dict]) -> list[dict]:
    scored = []
    for item in items:
        try:
            result = score_headline(item["asset"], item["headline"])
        except Exception as exc:
            print(f"[ai_bias] scoring failed for {item['asset']!r}: {exc}")
            result = {
                "impact": "medium",
                "sentiment": "neutral",
                "bias": "neutral",
                "explanation": "AI scoring temporarily unavailable.",
            }
        scored.append({**item, **result})
    return scored

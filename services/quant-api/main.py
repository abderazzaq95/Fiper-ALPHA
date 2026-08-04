from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

import ai_bias
import mock_data

app = FastAPI(title="Fiper Alpha API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/api/prices")
def prices():
    return mock_data.get_prices()


@app.get("/api/bias-summary")
def bias_summary():
    return mock_data.get_bias_summary()


@app.get("/api/calendar")
def calendar():
    return mock_data.get_calendar()


@app.get("/api/news")
def news():
    return ai_bias.score_headlines(mock_data.get_raw_headlines())

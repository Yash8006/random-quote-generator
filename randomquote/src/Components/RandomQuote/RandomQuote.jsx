import React, { useState, useEffect, useCallback } from 'react';
import './RandomQuote.css';
import reload_icon from '../assets/reload.png';
import { quotes as localQuotes } from '../assets/data';
import SavedQuotes from '../SavedQuotes/SavedQuotes';

const API_URL = 'https://dummyjson.com/quotes/random';

const RandomQuote = () => {
    const [showSaved, setShowSaved] = useState(false);
    const [quote, setQuote] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchQuote = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }
            const data = await response.json();
            setQuote({
                text: data.quote,
                author: data.author,
            });
        } catch (err) {
            console.warn('API fetch failed, using local quotes:', err.message);
            setError('API unavailable — showing a local quote.');
            const randomIndex = Math.floor(Math.random() * localQuotes.length);
            setQuote(localQuotes[randomIndex]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchQuote();
    }, [fetchQuote]);

    const saveQuote = () => {
        if (!quote) return;
        const savedQuotes =
            JSON.parse(localStorage.getItem("savedQuotes")) || [];

        const exists = savedQuotes.some(
            (q) => q.text === quote.text
        );

        if (!exists) {
            savedQuotes.push(quote);
            localStorage.setItem(
                "savedQuotes",
                JSON.stringify(savedQuotes)
            );
            alert("Quote saved!");
        } else {
            alert("Quote already saved.");
        }
    };

    if (showSaved) {
        return <SavedQuotes goBack={() => setShowSaved(false)} />;
    }

    return (
        <div className="container">
            {loading ? (
                <div className="quote loading-text">Loading…</div>
            ) : (
                <>
                    <div className="quote">"{quote?.text}"</div>
                    {error && <div className="error-notice">{error}</div>}
                </>
            )}

            <div className="line">
                <div className="bottom">
                    <div className="author">
                        {quote?.author || "Unknown"}
                    </div>

                    <div className="icons">
                        <button
                            className="save-btn"
                            onClick={saveQuote}
                            disabled={loading}
                        >
                            Save
                        </button>

                        <button
                            className="save-btn"
                            onClick={() => setShowSaved(true)}
                        >
                            See Saved
                        </button>

                        <img
                            src={reload_icon}
                            onClick={fetchQuote}
                            alt="reload"
                            className={loading ? 'spinning' : ''}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RandomQuote;

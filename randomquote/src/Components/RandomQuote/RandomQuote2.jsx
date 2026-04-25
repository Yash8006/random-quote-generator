import React, { useState } from 'react';
import './RandomQuote.css';
import reload_icon from '../assets/reload.png';
import { quotes } from '../assets/data';


const RandomQuote = () => {

    const getRandomQuote = () => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        return quotes[randomIndex];
    };

    const [quote, setQuote] = useState(getRandomQuote);

    const getQuote = () => {
        setQuote(getRandomQuote());
    };

    const saveQuote = () => {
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

    return (
        <div className="page">

            {/* Sunrise */}
            <div className="sunrise"></div>

            {/* Flowers */}
            <div className="flowers">
                <div className="flower"></div>
                <div className="flower"></div>
                <div className="flower"></div>
                <div className="flower"></div>
                <div className="flower"></div>
            </div>

            {/* Quote Card */}
            <div className="container">
                <div className="quote">“{quote.text}”</div>

                <div className="line">
                    <div className="bottom">
                        <div className="author">
                            {quote.author || "Unknown"}
                        </div>

                        <div className="icons">
                            <button onClick={saveQuote} className="save-btn">
                                Save
                            </button>

                            <img
                                src={reload_icon}
                                onClick={getQuote}
                                alt="reload"
                                title="New Quote"
                            />
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default RandomQuote;

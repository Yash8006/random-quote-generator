import React, { useState } from "react";
import "./SavedQuotes.css";

const SavedQuotes = ({ goBack }) => {

    const [savedQuotes, setSavedQuotes] = useState(() => {
    return JSON.parse(localStorage.getItem("savedQuotes")) || [];
});


    const deleteQuote = (index) => {
        const updated = [...savedQuotes];
        updated.splice(index, 1);
        setSavedQuotes(updated);
        localStorage.setItem("savedQuotes", JSON.stringify(updated));
    };

    return (
        <div className="saved-page">
            <button className="back-btn" onClick={goBack}>
                ← Back
            </button>

            <h2>Saved Quotes</h2>

            {savedQuotes.length === 0 ? (
                <p>No saved quotes yet.</p>
            ) : (
                <div className="saved-list">
                    {savedQuotes.map((q, index) => (
                        <div className="saved-card" key={index}>
                            <p className="saved-text">“{q.text}”</p>
                            <p className="saved-author">
                                — {q.author || "Unknown"}
                            </p>
                            <button
                                className="delete-btn"
                                onClick={() => deleteQuote(index)}
                            >
                                Delete
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SavedQuotes;

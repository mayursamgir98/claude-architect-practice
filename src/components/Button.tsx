import React from 'react';

export const Button = ({ label, onClick }) => {
    return (
        <button onClick={onClick} className="btn-primary">
            {label}
        </button>
    );
};

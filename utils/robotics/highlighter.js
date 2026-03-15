import React from 'react';

export const highlightPython = (text) => {
    if (!text) return null;
    const tokens = text.split(/(\s+|\(|\)|:|,|\.)/);
    const keywords = ['def', 'if', 'else', 'return', 'pass', 'for', 'while', 'import', 'from', 'as'];
    const robotFns = ['move', 'rotate_gun', 'shoot', 'detect_enemy', 'onJoystickMove', 'toggle_shield', 'set_stats'];
    
    return tokens.map((token, i) => {
        if (keywords.includes(token)) return <span key={i} className="text-pink-500">{token}</span>;
        if (robotFns.includes(token)) return <span key={i} className="text-yellow-400">{token}</span>;
        if (token.startsWith('robot')) return <span key={i} className="text-blue-400">{token}</span>;
        if (token.match(/^[A-Z_]+$/)) return <span key={i} className="text-orange-400">{token}</span>;
        if (token.includes('on_')) return <span key={i} className="text-green-400">{token}</span>;
        if (token.match(/^\d+$/)) return <span key={i} className="text-blue-300">{token}</span>;
        return <span key={i}>{token}</span>;
    });
};

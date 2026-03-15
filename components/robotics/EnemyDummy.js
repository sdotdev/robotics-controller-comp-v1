import React from 'react';

export default function EnemyDummy({ state }) {
  return (
    <div 
      className={`absolute w-12 h-12 rounded-full border-4 flex items-center justify-center transition-all duration-500 ${state.enemy.isHit ? 'bg-red-500 border-red-200 shadow-[0_0_20px_rgba(239,68,68,0.5)]' : 'bg-white border-red-600 shadow-lg'}`}
      style={{ transform: `translate(${state.enemy.x}px, ${state.enemy.y}px)` }}
    >
        <div className={`w-3 h-3 rounded-full ${state.enemy.isHit ? 'bg-white' : 'bg-red-600'}`}></div>
        {state.enemy.isHit && <div className="absolute inset-0 border-4 border-red-400 rounded-full animate-ping"></div>}
    </div>
  );
}

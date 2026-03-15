'use client';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import RobotUnit from './RobotUnit';
import EnemyDummy from './EnemyDummy';

export default function RobotSimulator({ state, triggers, isFocused }) {
  const containerRef = useRef(null);
  const [containerSize, setContainerSize] = useState({ width: 800, height: 400 });

  useLayoutEffect(() => {
    if (!containerRef.current) return;
    const updateSize = () => {
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setContainerSize({ width: rect.width, height: rect.height });
      }
    };
    updateSize();
  }, [isFocused]);

  useEffect(() => {
    if (!containerRef.current) return;
    const updateSize = () => {
      const rect = containerRef.current.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setContainerSize({ width: rect.width, height: rect.height });
      }
    };
    const observer = new ResizeObserver(updateSize);
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const activeKeys = useRef(new Set());

  useEffect(() => {
    if (!triggers || !isFocused) {
      activeKeys.current.clear();
      return;
    }

    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName) || document.activeElement?.isContentEditable) return;

      const key = e.key.toLowerCase();
      if (['w', 's', 'a', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        if (key === 'w' || key === 'arrowup' || key === 's' || key === 'arrowdown') e.preventDefault();
        activeKeys.current.add(key);
      }
    };

    const handleKeyUp = (e) => {
      activeKeys.current.delete(e.key.toLowerCase());
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // Movement loop
    const moveInterval = setInterval(() => {
      if (activeKeys.current.has('w') || activeKeys.current.has('arrowup')) triggers.joystick('FORWARD');
      if (activeKeys.current.has('s') || activeKeys.current.has('arrowdown')) triggers.joystick('BACKWARD');
      if (activeKeys.current.has('a') || activeKeys.current.has('arrowleft')) triggers.joystick('LEFT');
      if (activeKeys.current.has('d') || activeKeys.current.has('arrowright')) triggers.joystick('RIGHT');
    }, 50);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      clearInterval(moveInterval);
    };
  }, [triggers, isFocused]);

  const getCameraTransform = () => {
    const margin = 100;
    const robotX = state.x ?? 0;
    const robotY = state.y ?? 0;
    const enemyX = state.enemy?.x ?? 0;
    const enemyY = state.enemy?.y ?? 0;

    // Find bounding box
    const minX = Math.min(robotX, enemyX) - margin;
    const maxX = Math.max(robotX, enemyX) + margin;
    const minY = Math.min(robotY, enemyY) - margin;
    const maxY = Math.max(robotY, enemyY) + margin;

    const boundsWidth = maxX - minX;
    const boundsHeight = maxY - minY;
    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;

    // Calculate scale
    const scaleX = containerSize.width / boundsWidth;
    const scaleY = containerSize.height / boundsHeight;
    const scale = Math.min(Math.max(Math.min(scaleX, scaleY), 0.5), 2);

    // Viewport center
    const viewportCenterX = containerSize.width / 2;
    const viewportCenterY = containerSize.height / 2;

    return `translate(${viewportCenterX}px, ${viewportCenterY}px) scale(${scale}) translate(${-centerX}px, ${-centerY}px)`;
  };

  return (
    <div className={`p-4 border border-gray-300 text-black! rounded-md bg-white shadow-sm flex flex-col gap-4 transition-all duration-500 ${isFocused ? 'h-[80vh] border-0 shadow-none' : ''}`}>
      <div className="flex justify-between items-center">
        <h2 className={`font-bold transition-all ${isFocused ? 'text-3xl' : 'text-xl'}`}>View</h2>
        <div className={`flex gap-4 text-xs   font-black transition-all ${isFocused ? 'scale-125 origin-right pr-4' : ''}`}>
          <div className="flex flex-col items-end">
            <span className="text-blue-600">Engine {state.stats.speed}</span>
            <div className="w-16 h-1 bg-gray-200"><div className="h-full bg-blue-500" style={{ width: `${state.stats.speed * 10}%` }}></div></div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-purple-600">Defense {state.stats.defense}</span>
            <div className="w-16 h-1 bg-gray-200"><div className="h-full bg-purple-500" style={{ width: `${state.stats.defense * 10}%` }}></div></div>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-green-600">Sensors {state.stats.sensorRange}</span>
            <div className="w-16 h-1 bg-gray-200"><div className="h-full bg-green-500" style={{ width: `${state.stats.sensorRange * 10}%` }}></div></div>
          </div>
        </div>
      </div>

      <div
        ref={containerRef}
        className={`relative bg-gray-200 rounded-xl border-4 border-black overflow-hidden transition-all duration-500 ${isFocused ? 'flex-1' : 'h-64'}`}
      >
        <div
          className="absolute inset-0 transition-transform duration-200 ease-out"
          style={{
            transform: getCameraTransform(),
            transformOrigin: '0 0'
          }}
        >
          {/* Grid Background */}
          <div
            className="absolute pointer-events-none opacity-20"
            style={{
              left: '-10000px',
              top: '-10000px',
              width: '20000px',
              height: '20000px',
              backgroundImage: 'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)',
              backgroundSize: '50px 50px'
            }}
          ></div>

          <EnemyDummy state={state} />
          <RobotUnit state={state} />
        </div>
      </div>

      <div className="h-4 flex items-center justify-center">
        {state.isMoving && (
          <div className="text-blue-800 font-bold animate-pulse   text-[10px] tracking-widest">
            Drive Active
          </div>
        )}
      </div>

      {triggers && isFocused && (
        <div className="flex justify-between items-center bg-gray-100 p-4 rounded-xl border-2 border-gray-300">
          <div className="relative w-24 h-24">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-gray-400 hover:bg-gray-500 rounded-t cursor-pointer" onClick={() => triggers.joystick('FORWARD')}></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-gray-400 hover:bg-gray-500 rounded-b cursor-pointer" onClick={() => triggers.joystick('BACKWARD')}></div>
            <div className="absolute top-1/2 left-0 -translate-y-1/2 w-8 h-8 bg-gray-400 hover:bg-gray-500 rounded-l cursor-pointer" onClick={() => triggers.joystick('LEFT')}></div>
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-8 h-8 bg-gray-400 hover:bg-gray-500 rounded-r cursor-pointer" onClick={() => triggers.joystick('RIGHT')}></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gray-600 rounded-full"></div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={triggers.buttonA}
              className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 border-b-4 border-red-700 text-white font-black flex items-center justify-center active:border-b-0 active:translate-y-1 cursor-pointer"
            >
              A
            </button>
            <button
              onClick={triggers.buttonB}
              className="w-12 h-12 rounded-full bg-blue-500 hover:bg-blue-600 border-b-4 border-blue-700 text-white font-black flex items-center justify-center active:border-b-0 active:translate-y-1 cursor-pointer mt-4"
            >
              B
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
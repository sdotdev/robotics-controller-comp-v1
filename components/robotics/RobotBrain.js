'use client';
import { useState, useCallback, useRef, useEffect } from 'react';

export function useRobotBrain() {
  const [robotState, setRobotState] = useState({
    x: 0,
    y: 0,
    gunAngle: 0,
    isMoving: false,
    isShooting: false,
    isShielded: false,
    stats: {
      speed: 10,
      defense: 0,
      sensorRange: 5
    },
    weapon: 'gun', // 'gun' or 'axe'
    axeAngle: 0,
    axeSpeed: 0,
    enemy: {
      x: 0,
      y: -250,
      isHit: false
    },
    lastCommand: 'None'
  });

  const callbacks = useRef({
    onJoystickMove: null,
    onButtonA: null,
    onButtonB: null,
    onAlways: [],
    onInit: null
  });
  
  const moveTimer = useRef(null);

  const move = useCallback((direction, distance) => {
    setRobotState(prev => {
      const nx = prev.x || 0;
      const ny = prev.y || 0;
      const speedFactor = Math.max(0.2, 1 - (prev.stats.defense / 15));
      const dist = Number(distance) * speedFactor;
      
      let tx = nx;
      let ty = ny;
      if (direction === 'FORWARD') ty -= dist;
      if (direction === 'BACKWARD') ty += dist;
      if (direction === 'RIGHT') tx += dist;
      if (direction === 'LEFT') tx -= dist;

      return {
        ...prev,
        x: tx,
        y: ty,
        isMoving: true,
        lastCommand: `Move ${direction}`
      };
    });
    
    if (moveTimer.current) clearTimeout(moveTimer.current);
    moveTimer.current = setTimeout(() => {
      setRobotState(prev => ({ ...prev, isMoving: false }));
      moveTimer.current = null;
    }, 100);
  }, []);

  const rotateGun = useCallback((angle) => {
    setRobotState(prev => ({
      ...prev,
      gunAngle: (prev.gunAngle || 0) + Number(angle),
      lastCommand: `Rotate ${angle}`
    }));
  }, []);

  const shoot = useCallback(() => {
    setRobotState(prev => {
      // Hit detection
      const dx = prev.enemy.x - (prev.x || 0);
      const dy = prev.enemy.y - (prev.y || 0);
      const targetAngle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
      
      // Normalize angles to 0-360 for comparison
      const normGun = ((prev.gunAngle % 360) + 360) % 360;
      const normTarget = ((targetAngle % 360) + 360) % 360;
      const diff = Math.abs(normGun - normTarget);
      const isHit = diff < 5 || diff > 355; // 5 degree tolerance

      return { 
        ...prev, 
        isShooting: true, 
        lastCommand: 'Shoot',
        enemy: { ...prev.enemy, isHit: isHit || prev.enemy.isHit }
      };
    });
    
    setTimeout(() => {
      setRobotState(prev => ({ ...prev, isShooting: false }));
    }, 200);
  }, []);

  const toggleShield = useCallback((active) => {
    setRobotState(prev => ({ ...prev, isShielded: active, lastCommand: `Shield ${active ? 'ON' : 'OFF'}` }));
  }, []);

  const updateStats = useCallback((type, value) => {
    setRobotState(prev => {
      const newStats = { ...prev.stats, [type]: Number(value) };
      return { ...prev, stats: newStats, lastCommand: `Set ${type} to ${value}` };
    });
  }, []);

  const setWeapon = useCallback((weapon) => {
    setRobotState(prev => ({ ...prev, weapon, lastCommand: `Equip ${weapon}` }));
  }, []);

  const setAxeSpeed = useCallback((speed) => {
    const val = Number(speed);
    setRobotState(prev => {
        if (prev.axeSpeed === val) return prev;
        return { ...prev, axeSpeed: val, lastCommand: `Axe Speed ${speed}` };
    });
  }, []);

  const robotInit = useCallback((speed, defense, sensors) => {
    setRobotState(prev => ({
        ...prev,
        stats: { speed: Number(speed), defense: Number(defense), sensorRange: Number(sensors) },
        lastCommand: 'Initialized'
    }));
  }, []);

  const detectEnemy = useCallback(() => {
    const detected = Math.random() > 0.5;
    return detected;
  }, []);

  const pointAtTarget = useCallback((tx, ty) => {
    setRobotState(prev => {
      const dx = tx - (prev.x || 0);
      const dy = ty - (prev.y || 0);
      const angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90; // Adjust for bot orientation
      return { ...prev, gunAngle: angle, lastCommand: `Aim at ${tx},${ty}` };
    });
  }, []);

  const resetEnemy = useCallback(() => {
     setRobotState(prev => ({
        ...prev,
        enemy: {
            x: (Math.random() - 0.5) * 300,
            y: (Math.random() - 0.5) * 300,
            isHit: false
        }
     }));
  }, []);

  const executeCode = (jsCode) => {
    // reset callbacks
    callbacks.current = {
      onJoystickMove: null,
      onButtonA: null,
      onButtonB: null,
      onAlways: [],
      onInit: null
    };

    const robot = {
      move,
      rotateGun,
      shoot,
      detectEnemy,
      toggleShield,
      updateStats,
      onJoystickMove: (fn) => { callbacks.current.onJoystickMove = fn; },
      onButtonA: (fn) => { callbacks.current.onButtonA = fn; },
      onButtonB: (fn) => { callbacks.current.onButtonB = fn; },
      onAlways: (fn) => { callbacks.current.onAlways.push(fn); },
      onInit: (weapon, fn) => { 
        if (weapon && weapon !== 'none') setWeapon(weapon);
        callbacks.current.onInit = fn; 
      },
      getEnemyX: () => robotState.enemy.x,
      getEnemyY: () => robotState.enemy.y,
      pointAtTarget,
      resetEnemy,
      setWeapon,
      setAxeSpeed,
      robotInit,
      // Safety no-op for removed feature
      highlightBlock: () => {}
    };

    try {
      // eslint-disable-next-line no-eval
      eval(jsCode);
      // Run Init once
      if (callbacks.current.onInit) {
          callbacks.current.onInit();
      }
    } catch (err) {
      console.error('Brain Error', err);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
        // Run Always callbacks
        if (callbacks.current.onAlways) {
            callbacks.current.onAlways.forEach(fn => {
                try { fn(); } catch(e) { console.error('Loop Error', e); }
            });
        }

        // Auto-rotate axe if active
        setRobotState(prev => {
            let nextState = prev;
            
            // Auto-rotate axe
            if (prev.weapon === 'axe' && prev.axeSpeed !== 0) {
                nextState = { ...nextState, axeAngle: (nextState.axeAngle + nextState.axeSpeed) % 360 };
            }

            return nextState === prev ? prev : nextState;
        });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const triggerJoystick = (direction) => {
    if (callbacks.current.onJoystickMove) {
      callbacks.current.onJoystickMove(direction);
    }
  };

  const triggerButtonA = () => {
    if (callbacks.current.onButtonA) {
      callbacks.current.onButtonA();
    }
  };

  const triggerButtonB = () => {
    if (callbacks.current.onButtonB) {
      callbacks.current.onButtonB();
    }
  };

  const setHighlightCallback = useCallback((fn) => {
    callbacks.current.highlightBlock = fn;
  }, []);

  return { robotState, executeCode, triggerJoystick, triggerButtonA, triggerButtonB, setHighlightCallback };
}

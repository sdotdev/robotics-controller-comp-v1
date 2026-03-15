'use client';
import React, { useEffect, useRef, useState } from 'react';
import * as Blockly from 'blockly/core';
import 'blockly/blocks';
import { javascriptGenerator } from 'blockly/javascript';
import { pythonGenerator } from 'blockly/python';
import * as en from 'blockly/msg/en';

import '../utils/robotics/blocks';
import '../utils/robotics/generator';
import { useRobotBrain } from './robotics/RobotBrain';
import RobotSimulator from './robotics/RobotSimulator';
import { toolbox } from '../utils/robotics/toolbox';
import { getPresetXml } from '../utils/robotics/presets';
import { highlightPython } from '../utils/robotics/highlighter';

Blockly.setLocale(en);

export default function BlocklyEditor() {
    const blocklyDiv = useRef(null);
    const workspaceRef = useRef(null);
    const { robotState, executeCode, triggerJoystick, triggerButtonA, triggerButtonB } = useRobotBrain();
    const [code, setCode] = useState('');
    const [isLoaded, setIsLoaded] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    const loadPreset = (type) => {
        if (!workspaceRef.current) return;
        workspaceRef.current.clear();
        const xmlText = getPresetXml(type);
        if (xmlText) {
            Blockly.Xml.domToWorkspace(Blockly.utils.xml.textToDom(xmlText.trim()), workspaceRef.current);
        }
    };

    const runBrain = () => {
        if (!workspaceRef.current) return;

        // Ensure no highlighting prefix is left over
        javascriptGenerator.STATEMENT_PREFIX = null;

        const jsCode = javascriptGenerator.workspaceToCode(workspaceRef.current);
        executeCode(jsCode);
        setIsLoaded(true);
        setIsFocused(true);
        setTimeout(() => setIsLoaded(false), 2000);
    };

    const stopBrain = () => {
        setIsFocused(false);
    };

    useEffect(() => {
        if (blocklyDiv.current && !workspaceRef.current) {
            workspaceRef.current = Blockly.inject(blocklyDiv.current, {
                toolbox,
                zoom: {
                    controls: true,
                    wheel: true,
                    startScale: 1.0,
                    maxScale: 3,
                    minScale: 0.3,
                    scaleSpeed: 1.2
                }
            });

            workspaceRef.current.addChangeListener(() => {
                const generatedPython = pythonGenerator.workspaceToCode(workspaceRef.current);
                setCode(generatedPython);
            });
        }
    }, []);

    const triggers = {
        joystick: triggerJoystick,
        buttonA: triggerButtonA,
        buttonB: triggerButtonB
    };

    return (
        <div className="p-4 min-h-screen bg-gray-100 flex flex-col gap-4">
            <header className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex flex-wrap items-center gap-6">
                    <h1 className="text-2xl font-black text-black tracking-tighter whitespace-nowrap">Robotics comp</h1>
                    {!isFocused && (
                        <div className="flex flex-wrap gap-1 border-l-2 border-gray-300 pl-4">
                            <span className="text-[9px] font-black   text-gray-500 w-full mb-1">Presets</span>
                            <button onClick={() => loadPreset('FAST')} className="text-[10px] font-bold   border border-blue-400 px-2 py-0.5 text-blue-600 hover:bg-blue-100 bg-white cursor-pointer active:translate-y-0.5 transition-all">Fast</button>
                            <button onClick={() => loadPreset('HEAVY')} className="text-[10px] font-bold   border border-purple-400 px-2 py-0.5 text-purple-600 hover:bg-purple-100 bg-white cursor-pointer active:translate-y-0.5 transition-all">Heavy</button>
                            <button onClick={() => loadPreset('SCOUT')} className="text-[10px] font-bold   border border-green-400 px-2 py-0.5 text-green-700 hover:bg-green-100 bg-white cursor-pointer active:translate-y-0.5 transition-all">Scout</button>
                            <button onClick={() => loadPreset('SNIPER')} className="text-[10px] font-bold   border border-red-400 px-2 py-0.5 text-red-700 hover:bg-red-100 bg-white cursor-pointer active:translate-y-0.5 transition-all">Sniper</button>
                        </div>
                    )}
                </div>
                <div className="flex gap-2">
                    {isFocused ? (
                        <button
                            onClick={stopBrain}
                            className="px-8 py-3 bg-red-600 text-white font-black border-4 border-black hover:bg-red-700 cursor-pointer shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none transition-all   text-sm"
                        >
                            Stop nd edit
                        </button>
                    ) : (
                        <button
                            onClick={runBrain}
                            className={`px-8 py-3 text-white font-black transition-all   text-sm border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-1 active:translate-y-1 cursor-pointer whitespace-nowrap ${isLoaded ? 'bg-green-500' : 'bg-blue-600'}`}
                        >
                            {isLoaded ? 'Bot Uploaded!' : 'Start Bot'}
                        </button>
                    )}
                </div>
            </header>

            <div className={`flex flex-col lg:flex-row gap-4 flex-1 h-full min-h-0 ${isFocused ? 'items-center justify-center' : ''}`}>
                <div
                    className={`flex-2 border-2 border-black bg-[#f8f8f8] min-h-[500px] w-full lg:w-3/5 overflow-hidden ${isFocused ? 'hidden' : ''}`}
                    ref={blocklyDiv}
                    style={{ position: 'relative' }}
                ></div>

                <div className={`flex flex-col gap-4 ${isFocused ? 'flex-1 w-full' : 'w-full lg:w-2/5'} transition-all duration-500`}>
                    <div className={`${isFocused ? 'h-full' : ''}`}>
                        <RobotSimulator state={robotState} triggers={triggers} isFocused={isFocused} />
                    </div>

                    <div className={`border-2 border-black p-4 bg-white flex-1 min-h-[200px] overflow-auto ${isFocused ? 'hidden' : ''}`}>
                        <div className="flex justify-between items-center mb-3 pb-2 border-b border-gray-200">
                            <h2 className="text-[10px] font-black   text-gray-500 tracking-widest">Output</h2>
                            <div className="text-[9px] font-bold text-gray-400  ">Python</div>
                        </div>
                        <pre className="font-mono text-sm leading-relaxed text-black">
                            {highlightPython(code) || <span className="opacity-30 italic">Drag blocks to start bot</span>}
                        </pre>
                    </div>
                </div>
            </div>

            {/* Removed TutorialPanel */}
        </div>
    );
}

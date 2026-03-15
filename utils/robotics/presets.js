const nest = (blocks) => {
    if (!blocks || blocks.length === 0) return '';
    const [first, ...rest] = blocks;
    if (rest.length === 0) return first;
    const lastBlockIndex = first.lastIndexOf('</block>');
    if (lastBlockIndex === -1) return first;
    return first.slice(0, lastBlockIndex) + `<next>${nest(rest)}</next>` + first.slice(lastBlockIndex);
};

export const getPresetXml = (type) => {
    const robotInit = (weapon, statements) => `<block type="robot_init" x="20" y="20"><field name="WEAPON">${weapon}</field><statement name="DO">${statements}</statement></block>`;
    const statsBlock = (stat, val) => `<block type="robot_set_stats"><field name="STAT">${stat}</field><field name="VALUE">${val}</field></block>`;
    const joystickMove = (x, y) => `<block type="on_joystick" x="${x}" y="${y}"><statement name="DO"><block type="robot_move"><value name="DIRECTION"><block type="get_joystick_direction"></block></value><field name="DISTANCE">15</field></block></statement></block>`;
    const buttonAction = (button, action, x, y) => `<block type="on_button_${button}" x="${x}" y="${y}"><statement name="DO"><block type="${action}"></block></statement></block>`;

    if (type === 'FAST') {
        const initSteps = nest([
            statsBlock('speed', 10),
            statsBlock('defense', 1)
        ]);
        return `<xml xmlns="https://developers.google.com/blockly/xml">
            ${robotInit('gun', initSteps)}
            ${joystickMove(20, 160)}
            ${buttonAction('a', 'robot_shoot', 20, 280)}
        </xml>`;
    } 
    
    if (type === 'HEAVY') {
        const initSteps = nest([
            statsBlock('speed', 3),
            statsBlock('defense', 10),
            `<block type="variables_set"><field name="VAR" id="axe_spin">isSpinning</field><value name="VALUE"><block type="logic_boolean"><field name="BOOL">FALSE</field></block></value></block>`,
            `<block type="robot_set_axe_speed"><field name="SPEED">0</field></block>`
        ]);

        return `<xml xmlns="https://developers.google.com/blockly/xml">
            <variables>
              <variable id="axe_spin">isSpinning</variable>
            </variables>
            ${robotInit('axe', initSteps)}
            ${joystickMove(20, 250)}
            <block type="on_button_a" x="20" y="370">
              <statement name="DO">
                <block type="variables_set">
                  <field name="VAR" id="axe_spin">isSpinning</field>
                  <value name="VALUE">
                    <block type="logic_negate">
                      <value name="BOOL"><block type="variables_get"><field name="VAR" id="axe_spin">isSpinning</field></block></value>
                    </block>
                  </value>
                </block>
              </statement>
            </block>
            <block type="on_always" x="20" y="480">
              <statement name="DO">
                <block type="controls_if">
                  <mutation else="1"></mutation>
                  <value name="IF0"><block type="variables_get"><field name="VAR" id="axe_spin">isSpinning</field></block></value>
                  <statement name="DO0">
                    <block type="robot_set_axe_speed"><field name="SPEED">25</field></block>
                  </statement>
                  <statement name="ELSE">
                    <block type="robot_set_axe_speed"><field name="SPEED">0</field></block>
                  </statement>
                </block>
              </statement>
            </block>
        </xml>`;
    } 
    
    if (type === 'SCOUT') {
        const initSteps = nest([
            statsBlock('speed', 8),
            statsBlock('sensorRange', 10)
        ]);
        return `<xml xmlns="https://developers.google.com/blockly/xml">
            ${robotInit('gun', initSteps)}
            ${joystickMove(20, 160)}
            <block type="on_button_a" x="20" y="280"><statement name="DO"><block type="controls_if"><value name="IF0"><block type="robot_detect_enemy"></block></value><statement name="DO0"><block type="robot_shoot"></block></statement></block></statement></block>
        </xml>`;
    } 
    
    if (type === 'SNIPER') {
        const initSteps = nest([
            statsBlock('speed', 4),
            statsBlock('defense', 6)
        ]);
        return `<xml xmlns="https://developers.google.com/blockly/xml">
            ${robotInit('gun', initSteps)}
            ${joystickMove(20, 160)}
            <block type="on_always" x="20" y="320">
              <statement name="DO">
                <block type="robot_point_at_target">
                  <value name="X"><block type="robot_get_enemy_x"></block></value>
                  <value name="Y"><block type="robot_get_enemy_y"></block></value>
                </block>
              </statement>
            </block>
            <block type="on_button_a" x="20" y="440">
              <statement name="DO">
                <block type="robot_shoot"></block>
              </statement>
            </block>
        </xml>`;
    }
    return '';
};

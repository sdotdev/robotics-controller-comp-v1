export const toolbox = {
    kind: 'categoryToolbox',
    contents: [
        {
            kind: 'category',
            name: 'Start',
            colour: '120',
            contents: [
                { kind: 'block', type: 'robot_init' },
                { kind: 'block', type: 'on_always' },
                { kind: 'block', type: 'on_joystick' },
                { kind: 'block', type: 'on_button_a' },
                { kind: 'block', type: 'on_button_b' },
            ]
        },
        {
            kind: 'category',
            name: 'Move & Fight',
            colour: '230',
            contents: [
                { kind: 'block', type: 'robot_move' },
                { kind: 'block', type: 'direction_constant' },
                { kind: 'block', type: 'robot_rotate_gun' },
                { kind: 'block', type: 'robot_shoot' },
                { kind: 'block', type: 'robot_shield' },
                { kind: 'block', type: 'robot_set_axe_speed' },
                { kind: 'block', type: 'robot_set_weapon' },
            ]
        },
        {
            kind: 'category',
            name: 'Sensors',
            colour: '30',
            contents: [
                { kind: 'block', type: 'robot_detect_enemy' },
                { kind: 'block', type: 'robot_point_at_target' },
                { kind: 'block', type: 'robot_get_enemy_x' },
                { kind: 'block', type: 'robot_get_enemy_y' },
                { kind: 'block', type: 'get_joystick_direction' },
            ]
        },
        {
            kind: 'category',
            name: 'Decision',
            colour: '210',
            contents: [
                { kind: 'block', type: 'controls_if' },
                { kind: 'block', type: 'logic_compare' },
                { kind: 'block', type: 'logic_boolean' },
                { kind: 'block', type: 'logic_negate' },
            ]
        },
        {
            kind: 'category',
            name: 'Numbers',
            colour: '20',
            contents: [
                { kind: 'block', type: 'math_number' },
                { kind: 'block', type: 'robot_set_stats' },
            ]
        },
        {
            kind: 'category',
            name: 'Variables',
            custom: 'VARIABLE',
            colour: '330'
        }
    ],
};

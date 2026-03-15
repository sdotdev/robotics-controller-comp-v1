import { javascriptGenerator } from 'blockly/javascript';
import { pythonGenerator } from 'blockly/python';

// Javascript
javascriptGenerator.forBlock['direction_constant'] = function(block) {
  const dir = block.getFieldValue('DIRECTION');
  return [`'${dir}'`, javascriptGenerator.ORDER_ATOMIC];
};

javascriptGenerator.forBlock['get_joystick_direction'] = function(block) {
  return ['DIRECTION', javascriptGenerator.ORDER_ATOMIC];
};

javascriptGenerator.forBlock['robot_move'] = function(block) {
  const direction = javascriptGenerator.valueToCode(block, 'DIRECTION', javascriptGenerator.ORDER_NONE) || "'FORWARD'";
  const distance = block.getFieldValue('DISTANCE');
  return `robot.move(${direction}, ${distance});\n`;
};

javascriptGenerator.forBlock['robot_rotate_gun'] = function(block) {
  const angle = block.getFieldValue('ANGLE');
  return `robot.rotateGun(${angle});\n`;
};

javascriptGenerator.forBlock['robot_shoot'] = function(block) {
  return `robot.shoot();\n`;
};

javascriptGenerator.forBlock['robot_detect_enemy'] = function(block) {
  return ['robot.detectEnemy()', javascriptGenerator.ORDER_FUNCTION_CALL];
};

javascriptGenerator.forBlock['robot_shield'] = function(block) {
  const state = block.getFieldValue('STATE') === 'TRUE';
  return `robot.toggleShield(${state});\n`;
};

javascriptGenerator.forBlock['robot_get_enemy_x'] = function(block) {
  return ['robot.getEnemyX()', javascriptGenerator.ORDER_FUNCTION_CALL];
};

javascriptGenerator.forBlock['robot_get_enemy_y'] = function(block) {
  return ['robot.getEnemyY()', javascriptGenerator.ORDER_FUNCTION_CALL];
};

javascriptGenerator.forBlock['robot_point_at_target'] = function(block) {
  const x = javascriptGenerator.valueToCode(block, 'X', javascriptGenerator.ORDER_ATOMIC) || '0';
  const y = javascriptGenerator.valueToCode(block, 'Y', javascriptGenerator.ORDER_ATOMIC) || '0';
  return `robot.pointAtTarget(${x}, ${y});\n`;
};

javascriptGenerator.forBlock['robot_set_stats'] = function(block) {
  const stat = block.getFieldValue('STAT');
  const val = block.getFieldValue('VALUE');
  return `robot.updateStats('${stat}', ${val});\n`;
};

javascriptGenerator.forBlock['robot_init'] = function(block) {
  const weapon = block.getFieldValue('WEAPON');
  const statement = javascriptGenerator.statementToCode(block, 'DO');
  return `robot.onInit("${weapon}", function() {\n${statement}});\n`;
};

javascriptGenerator.forBlock['robot_set_weapon'] = function(block) {
  const weapon = block.getFieldValue('WEAPON');
  return `robot.setWeapon('${weapon}');\n`;
};

javascriptGenerator.forBlock['robot_set_axe_speed'] = function(block) {
  const speed = block.getFieldValue('SPEED');
  return `robot.setAxeSpeed(${speed});\n`;
};

// Python
pythonGenerator.forBlock['direction_constant'] = function(block) {
  const dir = block.getFieldValue('DIRECTION');
  return [`'${dir}'`, pythonGenerator.ORDER_ATOMIC];
};

pythonGenerator.forBlock['get_joystick_direction'] = function(block) {
  return ['DIRECTION', pythonGenerator.ORDER_ATOMIC];
};

pythonGenerator.forBlock['robot_move'] = function(block) {
  const direction = pythonGenerator.valueToCode(block, 'DIRECTION', pythonGenerator.ORDER_NONE) || "'FORWARD'";
  const distance = block.getFieldValue('DISTANCE');
  return `robot.move(${direction}, ${distance})\n`;
};

pythonGenerator.forBlock['robot_rotate_gun'] = function(block) {
  const angle = block.getFieldValue('ANGLE');
  return `robot.rotate_gun(${angle})\n`;
};

pythonGenerator.forBlock['robot_shoot'] = function(block) {
  return `robot.shoot()\n`;
};

pythonGenerator.forBlock['robot_detect_enemy'] = function(block) {
  return ['robot.detect_enemy()', pythonGenerator.ORDER_FUNCTION_CALL];
};

pythonGenerator.forBlock['robot_shield'] = function(block) {
  const state = block.getFieldValue('STATE').toLowerCase();
  return `robot.toggle_shield(${state})\n`;
};

pythonGenerator.forBlock['robot_set_stats'] = function(block) {
  const stat = block.getFieldValue('STAT');
  const val = block.getFieldValue('VALUE');
  return `robot.set_stats('${stat}', ${val})\n`;
};

pythonGenerator.forBlock['robot_get_enemy_x'] = function(block) {
  return ['robot.get_enemy_x()', pythonGenerator.ORDER_FUNCTION_CALL];
};

pythonGenerator.forBlock['robot_get_enemy_y'] = function(block) {
  return ['robot.get_enemy_y()', pythonGenerator.ORDER_FUNCTION_CALL];
};

pythonGenerator.forBlock['robot_point_at_target'] = function(block) {
  const x = pythonGenerator.valueToCode(block, 'X', pythonGenerator.ORDER_ATOMIC) || '0';
  const y = pythonGenerator.valueToCode(block, 'Y', pythonGenerator.ORDER_ATOMIC) || '0';
  return `robot.point_at_target(${x}, ${y})\n`;
};

pythonGenerator.forBlock['robot_init'] = function(block) {
  const weapon = block.getFieldValue('WEAPON');
  const statement = pythonGenerator.statementToCode(block, 'DO') || '  pass\n';
  return `def on_init():\n${statement}robot.on_init("${weapon}", on_init)\n`;
};

pythonGenerator.forBlock['robot_set_weapon'] = function(block) {
  const weapon = block.getFieldValue('WEAPON');
  return `robot.set_weapon('${weapon}')\n`;
};

pythonGenerator.forBlock['robot_set_axe_speed'] = function(block) {
  const speed = block.getFieldValue('SPEED');
  return `robot.set_axe_speed(${speed})\n`;
};

javascriptGenerator.forBlock['on_always'] = function(block) {
  const statement = javascriptGenerator.statementToCode(block, 'DO');
  return `robot.onAlways(function() {\n${statement}});\n`;
};

// Python Events
javascriptGenerator.forBlock['on_joystick'] = function(block) {
  const statement = javascriptGenerator.statementToCode(block, 'DO');
  return `robot.onJoystickMove(function(DIRECTION) {\n${statement}});\n`;
};

javascriptGenerator.forBlock['on_button_a'] = function(block) {
  const statement = javascriptGenerator.statementToCode(block, 'DO');
  return `robot.onButtonA(function() {\n${statement}});\n`;
};

javascriptGenerator.forBlock['on_button_b'] = function(block) {
  const statement = javascriptGenerator.statementToCode(block, 'DO');
  return `robot.onButtonB(function() {\n${statement}});\n`;
};

// Python Events
pythonGenerator.forBlock['on_always'] = function(block) {
  const statement = pythonGenerator.statementToCode(block, 'DO') || '  pass\n';
  return `def on_always():\n${statement}robot.onAlways(on_always)\n`;
};

pythonGenerator.forBlock['on_joystick'] = function(block) {
  const statement = pythonGenerator.statementToCode(block, 'DO') || '  pass\n';
  return `def on_joystick_move(DIRECTION):\n${statement}robot.onJoystickMove(on_joystick_move)\n`;
};

pythonGenerator.forBlock['on_button_a'] = function(block) {
  const statement = pythonGenerator.statementToCode(block, 'DO') || '  pass\n';
  return `def on_button_a():\n${statement}robot.onButtonA(on_button_a)\n`;
};

pythonGenerator.forBlock['on_button_b'] = function(block) {
  const statement = pythonGenerator.statementToCode(block, 'DO') || '  pass\n';
  return `def on_button_b():\n${statement}robot.onButtonB(on_button_b)\n`;
};

import * as Blockly from 'blockly/core';
import { FieldDropdown, FieldNumber, FieldTextInput } from 'blockly/core';
import { FieldAngle } from '@blockly/field-angle';
import 'blockly/blocks';

Blockly.Blocks['direction_constant'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('Direction:')
        .appendField(new FieldDropdown([
            ['forward', 'FORWARD'], 
            ['backward', 'BACKWARD'],
            ['left', 'LEFT'],
            ['right', 'RIGHT']
        ]), 'DIRECTION');
    this.setOutput(true, 'String');
    this.setColour(230);
  }
};

Blockly.Blocks['get_joystick_direction'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('Controller input');
    this.setOutput(true, 'String');
    this.setColour(290);
  }
};

Blockly.Blocks['robot_move'] = {
  init: function() {
    this.appendValueInput('DIRECTION')
        .setCheck('String')
        .appendField('Move bot');
    this.appendDummyInput()
        .appendField(new FieldNumber(10, 0), 'DISTANCE')
        .appendField('pixels');
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(230);
    this.setTooltip('Moves the main robot body');
    this.setHelpUrl('');
  }
};

Blockly.Blocks['robot_rotate_gun'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('Turn Gun')
        .appendField(new FieldAngle(90), 'ANGLE')
        .appendField('deg');
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(160);
    this.setTooltip('Rotates the side mounted gun');
    this.setHelpUrl('');
  }
};

Blockly.Blocks['robot_shoot'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('Shoot Gun');
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(160);
    this.setTooltip('Shoots a laser from the gun');
    this.setHelpUrl('');
  }
};

Blockly.Blocks['robot_detect_enemy'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('Enemy detected');
    this.setOutput(true, 'Boolean');
    this.setColour(30);
    this.setTooltip('Returns true if an enemy is in proximity');
    this.setHelpUrl('');
  }
};

Blockly.Blocks['on_joystick'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('When bot is moved');
    this.appendStatementInput('DO')
        .setCheck(null)
        .appendField('do');
    this.setColour(290);
    this.setTooltip('Executes when the joystick is used. Provides "DIRECTION" variable.');
    this.setHelpUrl('');
  }
};

Blockly.Blocks['on_button_a'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('When Button A is pressed');
    this.appendStatementInput('DO')
        .setCheck(null)
        .appendField('do');
    this.setColour(290);
    this.setTooltip('Executes when Button A is pressed');
    this.setHelpUrl('');
  }
};

Blockly.Blocks['on_button_b'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('When Button B is pressed');
    this.appendStatementInput('DO')
        .setCheck(null)
        .appendField('do');
    this.setColour(290);
    this.setTooltip('Executes when Button B is pressed');
    this.setHelpUrl('');
  }
};

Blockly.Blocks['robot_shield'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('Shield')
        .appendField(new FieldDropdown([['on', 'TRUE'], ['off', 'FALSE']]), 'STATE');
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(160);
  }
};

Blockly.Blocks['robot_set_stats'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('Set')
        .appendField(new FieldDropdown([
          ['Defense Armor', 'defense'], 
          ['Engine Speed', 'speed'],
          ['Scanning Range', 'sensorRange']
        ]), 'STAT')
        .appendField('to')
        .appendField(new FieldNumber(5, 0, 10), 'VALUE');
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(20);
  }
};

Blockly.Blocks['on_always'] = {
  init: function() {
    this.appendDummyInput().appendField('Repeat forever (Loop)');
    this.appendStatementInput('DO').appendField('do');
    this.setColour(120);
  }
};

Blockly.Blocks['robot_get_enemy_x'] = {
  init: function() {
    this.appendDummyInput().appendField('Enemy Left/Right position');
    this.setOutput(true, 'Number');
    this.setColour(30);
  }
};

Blockly.Blocks['robot_get_enemy_y'] = {
  init: function() {
    this.appendDummyInput().appendField('Enemy Up/Down position');
    this.setOutput(true, 'Number');
    this.setColour(30);
  }
};

Blockly.Blocks['robot_point_at_target'] = {
  init: function() {
    this.appendValueInput('X').setCheck('Number').appendField('Aim gun at X');
    this.appendValueInput('Y').setCheck('Number').appendField('Y');
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(30);
  }
};

Blockly.Blocks['robot_init'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('When Robot Starts');
    this.appendDummyInput()
        .appendField('Initial Weapon')
        .appendField(new Blockly.FieldDropdown([
          ['Laser Gun', 'gun'],
          ['Battle Axe', 'axe'],
          ['None', 'none']
        ]), 'WEAPON');
    this.appendStatementInput('DO')
        .setCheck(null);
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(120);
  }
};

Blockly.Blocks['robot_set_weapon'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('Equip')
        .appendField(new FieldDropdown([['Laser Gun', 'gun'], ['Battle Axe', 'axe']]), 'WEAPON');
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(230);
  }
};

Blockly.Blocks['robot_set_axe_speed'] = {
  init: function() {
    this.appendDummyInput()
        .appendField('Set Axe Spin Speed')
        .appendField(new FieldNumber(5, 0, 50), 'SPEED');
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(230);
  }
};

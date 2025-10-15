// assets/js/generators/c.js

if (!Blockly.C) Blockly.C = new Blockly.Generator('C');

Blockly.C.ORDER_ATOMIC = 0;
Blockly.C.ORDER_NONE = 99;

// Helper untuk string
Blockly.C.quote_ = function (string) {
    string = string.replace(/\\/g, '\\\\')
        .replace(/\n/g, '\\n')
        .replace(/'/g, "\\'");
    return '"' + string + '"';
};

// BLOK DASAR
Blockly.C['math_number'] = function (block) {
    return [block.getFieldValue('NUM'), Blockly.C.ORDER_ATOMIC];
};

Blockly.C['text'] = function (block) {
    return [Blockly.C.quote_(block.getFieldValue('TEXT')), Blockly.C.ORDER_ATOMIC];
};

Blockly.C['text_print'] = function (block) {
    const msg = Blockly.C.valueToCode(block, 'TEXT', Blockly.C.ORDER_NONE) || '""';
    return `printf("%s\\n", ${msg});\n`;
};

Blockly.C['variables_get'] = function (block) {
    const variable = Blockly.C.nameDB_.getName(
        block.getFieldValue('VAR'),
        Blockly.VARIABLE_CATEGORY_NAME
    );
    return [variable, Blockly.C.ORDER_ATOMIC];
};

Blockly.C['variables_set'] = function (block) {
    const variable = Blockly.C.nameDB_.getName(
        block.getFieldValue('VAR'),
        Blockly.VARIABLE_CATEGORY_NAME
    );
    const value = Blockly.C.valueToCode(block, 'VALUE', Blockly.C.ORDER_NONE) || '0';
    return `${variable} = ${value};\n`;
};

// Template akhir program
Blockly.C.finish = function (code) {
    return `#include <stdio.h>\n\nint main() {\n${code}\nreturn 0;\n}`;
};

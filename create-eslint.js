const fs = require('fs');

const eslintConfig = [
  "const js = require('@eslint/js');",
  "",
  "module.exports = [",
  "  js.configs.recommended,",
  "  {",
  "    languageOptions: {",
  "      ecmaVersion: 2021,",
  "      globals: {",
  "        require: 'readonly',",
  "        module: 'readonly',",
  "        exports: 'readonly',",
  "        process: 'readonly',",
  "        console: 'readonly',",
  "        __dirname: 'readonly',",
  "      },",
  "    },",
  "    rules: {",
  "      'no-unused-vars': 'error',",
  "      'no-console': 'warn',",
  "    },",
  "  },",
  "  {",
  "    files: ['tests/**/*.js'],",
  "    languageOptions: {",
  "      globals: {",
  "        describe: 'readonly',",
  "        test: 'readonly',",
  "        expect: 'readonly',",
  "        beforeEach: 'readonly',",
  "        jest: 'readonly',",
  "      },",
  "    },",
  "  },",
  "];",
].join('\n');

fs.writeFileSync('eslint.config.js', eslintConfig, { encoding: 'utf8' });
console.log('eslint.config.js creado OK');

// Verificar que no tiene BOM
const buf = fs.readFileSync('eslint.config.js');
if (buf[0] === 0xEF && buf[1] === 0xBB && buf[2] === 0xBF) {
  console.log('ERROR: tiene BOM');
} else {
  console.log('OK: sin BOM, listo para usar');
}

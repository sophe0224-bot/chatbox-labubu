// Dev-only build for JSX edits. No package install is needed to serve the site.
import { readFileSync, writeFileSync } from 'node:fs';
import { transformSync } from '@babel/core';
import jsx from '@babel/plugin-transform-react-jsx';
const src = readFileSync(new URL('./app.jsx', import.meta.url), 'utf8');
const {code} = transformSync(src, {
  babelrc:false, configFile:false, comments:false,
  plugins:[[jsx,{runtime:'automatic'}]]
});
const runtime = 'import {r as jsxRuntime} from "../assets/framework-DjPHiq1u.js";\nconst {jsx:_jsx,jsxs:_jsxs}=jsxRuntime();\nconst _Fragment=react().Fragment;';
const output = code.replace(/import \{ .*? \} from "react\/jsx-runtime";/g,'');
if(output.includes('react/jsx-runtime')) throw Error('Unexpected JSX runtime import');
writeFileSync(new URL('./app.js',import.meta.url),runtime+'\n'+output+'\n');

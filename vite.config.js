import {defineConfig} from 'vite';
import {cpSync} from 'node:fs';
export default defineConfig({base:'./',esbuild:{jsx:'automatic'},plugins:[{name:'publish-professional-motion',apply:'build',closeBundle(){cpSync('professional-motion','dist/professional-motion',{recursive:true});}}]});

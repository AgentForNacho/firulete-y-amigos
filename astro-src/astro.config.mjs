import { defineConfig } from 'astro/config';
export default defineConfig({
 site:'https://agentfornacho.github.io',
 base:'/firulete-y-amigos',
 output:'static',
 trailingSlash:'always',
 build:{format:'directory'},
 analytics:false
});

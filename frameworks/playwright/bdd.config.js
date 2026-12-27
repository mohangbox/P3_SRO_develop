//bdd.config.js
//Don't change anything in this file, it is used to configure the playwright-bdd framework.
import {defineConfig, devices} from '@playwright/bdd';
import {features} from 'process';

export default defineConfig({
    features: ['./*features'],
    steps: ['./*.js'],
    outputDir: '.features-gen',
});
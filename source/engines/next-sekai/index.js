import { TextFunction } from '@sonolus/core';
export { susToUSC } from './sus/convert.js';
export { uscToLevelData } from './usc/convert.js';
export * from './usc/index.js';
export const version = '2.19.0';
export const engineFullName = {
    en: 'Next SEKAI',
};
export const engineShortName = {
    en: 'Next SEKAI',
};
export const databaseEngineItem = {
    name: 'next-sekai',
    version: 13,
    title: { en: `${TextFunction.Localize}:${JSON.stringify(engineShortName)}` },
    subtitle: { en: `${TextFunction.Localize}:${JSON.stringify(engineFullName)}` },
    author: {
        en: 'qwewqa#590353',
    },
    description: {
        en: [
            'A new Project Sekai inspired engine for Sonolus.',
            `Version: ${version}`,
            '',
            'GitHub Repository',
            'https://github.com/Next-SEKAI/sonolus-next-sekai-engine',
        ].join('\n'),
    },
};

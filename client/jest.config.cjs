/** @type {import('jest').Config} */
module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    roots: ['<rootDir>/src'],
    moduleNameMapper: {
        //Espejo del alias '@' definido en vite.config.ts
        '^@/(.*)$': '<rootDir>/src/$1',
    },
    transform: {
        '^.+\\.tsx?$': [
            'ts-jest',
            {
                //tsconfig.json raíz es un archivo solution sin compilerOptions;
                //usamos tsconfig.test.json que extiende tsconfig.app.json (paths con @/)
                //con module/commonjs compatible con ts-jest
                tsconfig: 'tsconfig.test.json',
            },
        ],
    },
};

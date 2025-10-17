## Development Setup for new project and their dependencies with installation for only New setup
* npm list gulp
* package.json@1.0.0
└── gulp@3.9.1 
## Update to latest gulp ##
* npm install gulp@latest -- Local version: 4.0.2


* Then check gulp version - gulp -v
* CLI version: 2.3.0
* Local version: 4.0.2

## npm i npm-force-resolutions - When using NPM with Node.js < 16.14.0

 "resolutions": {
        "graceful-fs": "^4.2.11"
    },
"scripts": {
        "preinstall": "npx npm-force-resolutions",
    },

* After that install npm install
---------------------------------------

* When using NPM with Node.js >= 16.14.0 - package.json 
{
  "overrides": {
    "graceful-fs": "^4.2.11"
  }
}


## Steps to Install / Create new Project Setup in local machine with below dev dependencies 
## for only first time configuration other wise If package.json is in directory no need to install above dependencies --> Just follow Read.me File 

* npm init
* npm install -g gulp-cli
* npm install --save-dev typescript gulp@4.0.0 gulp-typescript
* npm install --save-dev browserify tsify vinyl-source-stream
* npm install --save-dev watchify fancy-log
* npm install --save-dev gulp-terser vinyl-buffer gulp-sourcemaps
* npm install --save-dev babelify@8 babel-core babel-preset-es2015 vinyl-buffer gulp-sourcemaps
* npm install --save-dev @types/angular
* npm install --save-dev @types/jquery
* npm install --save-dev gulp-rename
* npm install --save-dev gulp-replace
* npm install --save-dev gulp-uglify
* npm install --save-dev gulp-inject
* npm install --save-dev gulp-clean
* npm install --save-dev gulp-concat
* npm install --save-dev vinyl-paths --force
* npm install --save-dev gulp-sass@latest --force
* npm install --save-dev gulp-uglifycss --force
* npm install --save-dev gulp-rimraf --force
* npm install --save-dev gulp-concat-css --force
* npm install --save-dev sass gulp-sass --force
* npm install sass gulp-sass --save-dev --force
* npm install --save-dev sass --force
* npm install @types/jquery --save-dev --force

* npm audit fix --force

## Clone this project directory ##

* Follow Read.md file for more steps
*  Install - npm install 
* In Test --> Folder --> Export class --> Add import * as jQuery from 'jquery'; on top of export class.


## MARTECH MVT Testing & Optimization

## To Run the project at your local machine you will need following software/packages to be installed

* Install node
* Install Gulp
    * install gulp using npm i -g gulp-cli or refer gulp original site (gulp should be installed under user directory
      i.e. under "C:\Users\username")
    * add following "C:\Users\username\AppData\Roaming\npm" to system path variable
* Install any good code editor, like VS Code.
* You may also need to install python on your machine as for some machines gulp-sass will not get installed without it.
* Clone git repo and open mvt folder in code editor and run "npm i" in cmd

## Creating new test offer code

* To create a new mvt test folder, navigate to your local cloned repo to the mvt folder (...b2cwebapp-scripts-2/src/mvt)
  in your terminal. Run the following command: `./utils/targetInitProject.sh`


* This will bring up a few prompts asking for test information. Enter the test information and the folder structure, .ts
  file, gulp file, and other meta files will be generated.

## How to test your newly added Test( below instruction to be performed under newly created test folder)

* After writing your code (.ts and .scss file), you need to run gulp command under test folder,for ex.
  "...b2cwebapp-scripts-2\src\mvt\tests\2020-47.B>gulp ".
* It will generate compiled files under dist folder.
* Under manifest.json file update "matches" array and add all url's for which Test is applicable
* Open chrome new tab and write "chrome://extensions/"
* Enable "Developer mode"
* Click on "Load unpacked" button and select your test folder and upload it( so basically we will be creating chrome
  extension to test newly added Test)


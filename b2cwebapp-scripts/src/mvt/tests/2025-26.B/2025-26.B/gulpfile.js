let gulp = require('gulp');
let browserify = require('browserify');
let source = require('vinyl-source-stream');
let watchify = require('watchify');
let tsify = require('tsify');
let log = require('fancy-log');
let sass = require('gulp-sass')(require('sass')); 
const vinylpaths = require('vinyl-paths');
const path = require('path');

let uglify = require('gulp-uglify');
let uglifycss = require('gulp-uglifycss');
let rename = require('gulp-rename');
let sourcemaps = require('gulp-sourcemaps');
let buffer = require('vinyl-buffer');
let clean = require('gulp-rimraf');
let replace = require('gulp-replace');
let concat = require('gulp-concat');
let concatcss = require('gulp-concat-css');
let fs = require('fs');
var del = require('del');

let offerCSSFile = './dist/cssOffer.min.css',
    offerJSFile = './dist/jsOffer.min.js',
    targetOfferTemp = './targetOffer.temp',
    targetOfferFile = './dist/targetOffer.txt',
    tempJSFiles = './dist/*.js',
    tempCSSFiles = './dist/*.css',
    mainScssFile='./src/*.scss',
    sassFiles = ['./src/*.scss','../*.scss'],
    typescriptFiles = ['./src/*.ts', './*/*.ts', './*.ts', '../*.ts'],
    targetDir = './dist/';

function logMessage(message) {
    log('******************* - Executing task -> ' + message);
}

// Clean tasks that preserve the target offer file
gulp.task('cleanupJS', function() {
    log('Cleaning up JS...');
    return gulp.src(['./dist/*.js', '!./dist/jsOffer.min.js'], { allowEmpty: true }).pipe(vinylpaths(del));
});

gulp.task('cleanupCSS', function() {
    log('Cleaning up CSS...');
    return gulp.src(['./dist/*.css', '!./dist/cssOffer.min.css'], { allowEmpty: true }).pipe(vinylpaths(del));
});

gulp.task('cleanupOffer', function() {
    log('Cleaning up Offer...');
    return gulp
        .src(targetOfferFile, { allowEmpty: true })
        .pipe(vinylpaths(del));
});

let watchedBrowserify = watchify(
    browserify({
        basedir: '.',
        cache: {},
        debug: true,
        entries: ['src/2025-26.B.ts'],  
        packageCache: {},
    }).plugin(tsify)
);

gulp.task('clean-files', function() {
    logMessage('clean-files');
    
    // Ensure dist directory exists
    if (!fs.existsSync('dist')) {
        log('Creating dist directory...');
        fs.mkdirSync('dist', { recursive: true });
    }
    
    // Clean existing files in dist if any exist
    return gulp.src('dist/*', { read: false, allowEmpty: true }).pipe(clean());
});

function makeBundle() {
    logMessage('make bundle.js with watchify');
    
    // Ensure dist directory exists
    if (!fs.existsSync('dist')) {
        fs.mkdirSync('dist', { recursive: true });
    }
    
    return (
        watchedBrowserify
            .bundle()
            .on('error', log)
            .pipe(source('bundle.js'))
            .pipe(buffer())
            .pipe(gulp.dest('dist'))
    );
}

gulp.task('compressJS', function() {
    log('Compressing JavaScript files...');
    return gulp
        .src(tempJSFiles)
        .pipe(concat('scripts.js'))
        .pipe(gulp.dest(targetDir))
        .pipe(rename('jsOffer.min.js'))
        .pipe(uglify())
        .pipe(gulp.dest(targetDir))
        .on('end', function() {
            log('jsOffer.min.js created successfully');
        });
});

gulp.task('styles', function(done) {
    log('Building CSS files...');
    
    // Ensure dist directory exists
    if (!fs.existsSync('dist')) {
        fs.mkdirSync('dist', { recursive: true });
    }
    
    // Check if SCSS files exist
    const glob = require('glob');
    const scssFiles = glob.sync(mainScssFile);
    
    if (scssFiles.length === 0) {
        log('No SCSS files found, skipping styles task');
        done();
        return;
    }
    
    return gulp
        .src(mainScssFile, { allowEmpty: true })
        .pipe(sass().on('error', sass.logError))
        .pipe(gulp.dest(targetDir));
});

gulp.task('compressCSS', function() {
    log('Compressing CSS files...');
    return gulp
        .src(tempCSSFiles)
        .pipe(concat('styles.css'))
        .pipe(gulp.dest(targetDir))
        .pipe(rename('cssOffer.min.css'))
        .pipe(
            uglifycss({
                maxLineLen: 80,
                uglyComments: true,
            })
        )
        .pipe(gulp.dest(targetDir))
        .on('end', function() {
            log('cssOffer.min.css created successfully');
        });
});

gulp.task('createOfferFile', function(done) {
    log('Creating offer file...');
    
    // Ensure dist directory exists
    if (!fs.existsSync('dist')) {
        fs.mkdirSync('dist', { recursive: true });
    }
    
    // Add delay to ensure files are fully written
    setTimeout(() => {
        // Check if required files exist
        if (!fs.existsSync(targetOfferTemp)) {
            log('Error: targetOffer.temp not found');
            done();
            return;
        }
        
        if (!fs.existsSync(offerCSSFile)) {
            log('Error: cssOffer.min.css not found at: ' + path.resolve(offerCSSFile));
            done();
            return;
        }
        
        if (!fs.existsSync(offerJSFile)) {
            log('Error: jsOffer.min.js not found at: ' + path.resolve(offerJSFile));
            done();
            return;
        }
        
        try {
            // Read files with detailed logging
            const template = fs.readFileSync(targetOfferTemp, 'utf8');
            const css = fs.readFileSync(offerCSSFile, 'utf8');
            const js = fs.readFileSync(offerJSFile, 'utf8');
            
            log('Template length: ' + template.length);
            log('CSS length: ' + css.length);
            log('JS length: ' + js.length);
            
            // Replace content
            const result = template.replace(/STYLE/g, css).replace(/SCRIPT/g, js);
            
            // Write output file
            const outputPath = targetDir + 'targetOffer.txt';
            
            // Check if file exists and get current content for comparison
            let previousContent = '';
            if (fs.existsSync(outputPath)) {
                previousContent = fs.readFileSync(outputPath, 'utf8');
                log('Previous file size: ' + previousContent.length);
            } else {
                log('targetOffer.txt does not exist yet');
            }
            
            fs.writeFileSync(outputPath, result);
            
            // Verify the file was written
            if (fs.existsSync(outputPath)) {
                const newContent = fs.readFileSync(outputPath, 'utf8');
                const fileStats = fs.statSync(outputPath);
                
                log('✅ File written successfully!');
                log('New file size: ' + newContent.length + ' bytes');
                log('File modified time: ' + fileStats.mtime.toLocaleTimeString());
                
                // Check if content actually changed
                if (previousContent !== newContent) {
                    log('🔄 File content CHANGED');
                } else {
                    log('⚠️  File content is IDENTICAL to previous version');
                }
                
                // Show first 100 chars of the result to verify content
                log('Content preview: ' + result.substring(0, 100) + '...');
            } else {
                log('❌ File was NOT created successfully');
            }
            
            log('🎉 targetOffer.txt process completed!');
            log('Timestamp: ' + new Date().toLocaleTimeString());
            done();
        } catch (error) {
            log('❌ Error creating offer file: ' + error.message);
            log('Stack trace: ' + error.stack);
            done(error);
        }
    }, 200); // Increased delay to ensure files are ready
});

// Simplified and fixed watch task
gulp.task('watch', function() {
    log('🔍 Starting watch mode...');
    
    // Watch SCSS files - don't cleanup, just rebuild
    gulp.watch(sassFiles, gulp.series(
        'styles',
        'compressCSS',
        'createOfferFile'
    )).on('change', function(path) {
        log('📝 SCSS file changed: ' + path);
    });
    
    // Watch TypeScript files
    gulp.watch(typescriptFiles, gulp.series(
        makeBundle,
        'compressJS',
        'createOfferFile'
    )).on('change', function(path) {
        log('📝 TypeScript file changed: ' + path);
    });
    
    log('👀 Watching for file changes...');
});

// Build tasks
gulp.task(
    'default',
    gulp.series(
        'clean-files',
        'styles',
        'compressCSS',
        makeBundle,
        'compressJS',
        'createOfferFile',
        'watch'
    )
);

gulp.task(
    'build',
    gulp.series(
        'clean-files',
        'styles',
        'compressCSS',
        makeBundle,
        'compressJS',
        'createOfferFile'
    )
);

// Quick rebuild without cleaning
gulp.task(
    'rebuild',
    gulp.series(
        'styles',
        'compressCSS',
        makeBundle,
        'compressJS',
        'createOfferFile'
    )
);
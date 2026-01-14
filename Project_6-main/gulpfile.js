import gulp from 'gulp';
import shell from 'gulp-shell';

// Task to run the application using Parcel
gulp.task('build', shell.task([
  'npx parcel src/index.html'
]));

// Task to run Mocha tests
gulp.task('test', shell.task([
  'npx mocha'
]));

// Task to run Cypress end-to-end tests
gulp.task('cypress', shell.task([
  'npx cypress run'
]));

// Default task
gulp.task('default', gulp.series('build'));

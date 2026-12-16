CKEditor5 Anchor Drupal
===================================

This package implements the anchor feature for CKEditor 5. It allows inserting anchor elements (ID field) into the edited content and offers the UI to create and edit them.

This is a Drupal-adapted fork of [the original plugin by Northern Commerce](https://github.com/northernco/ckeditor5-anchor-drupal).

Packaged to be used with composer directly in Drupal, and maintained and supported for the [CKEditor Anchor Link](https://www.drupal.org/project/anchor_link) module. 


## Install with Composer
```
composer require vardot/ckeditor5-anchor-drupal:~3.0
```

3.0.x is for Drupal 12: `build/anchor-drupal.js` is a UMD build on the `CKEDITOR` global that Drupal 12 core ships. Use 2.0.x on Drupal 10.5 and 11.

## Developing the package

To read about the CKEditor 5 framework, visit the [CKEditor5 documentation](https://ckeditor.com/docs/ckeditor5/latest/framework/index.html).

## Available scripts

Run with `npm run <script>`:

* `build`: builds `build/anchor-drupal.js` with webpack. Every `ckeditor5` import resolves to the `CKEDITOR` global, as in Drupal core's own CKEditor 5 plugins. `npm install` runs it too.
* `lint`: ESLint on the JavaScript files.
* `stylelint`: Stylelint on `theme/**/*.css`.

## License

The `vardot/ckeditor5-anchor-drupal` package is available under [MIT license](https://opensource.org/licenses/MIT).
The `@northernco/ckeditor5-anchor-drupal` package is available under [MIT license](https://opensource.org/licenses/MIT).

However, it is the default license of packages created by the [ckeditor5-package-generator](https://www.npmjs.com/package/ckeditor5-package-generator) package and it can be changed.

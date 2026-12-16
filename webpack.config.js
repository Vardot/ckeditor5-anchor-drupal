/**
 * Builds build/anchor-drupal.js as a UMD bundle for Drupal 12.
 *
 * Every CKEditor 5 import resolves to the CKEDITOR UMD global that Drupal 12
 * core ships, as core's own plugins do (core/modules/ckeditor5/webpack.config.js).
 */
const path = require('node:path');
const TerserPlugin = require('terser-webpack-plugin');

module.exports = {
  mode: 'production',
  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        terserOptions: { format: { comments: false } },
        extractComments: false,
      }),
    ],
    moduleIds: 'named',
  },
  entry: path.resolve(__dirname, 'src', 'index.js'),
  output: {
    path: path.resolve(__dirname, 'build'),
    filename: 'anchor-drupal.js',
    library: ['CKEditor5', 'anchorDrupal'],
    libraryTarget: 'umd',
    globalObject: 'globalThis',
  },
  externals: [
    ({ request }, callback) => {
      // CKEditor 5 styles are in core's ckeditor5.css already.
      if (/^@ckeditor\/.+\.css$/.test(request)) {
        return callback(null, 'var {}');
      }
      if (request === 'ckeditor5' || request.startsWith('ckeditor5/') || request.startsWith('@ckeditor/')) {
        return callback(null, 'CKEDITOR');
      }
      return callback();
    },
  ],
  module: {
    rules: [
      { test: /\.svg$/, type: 'asset/source' },
      {
        test: /\.css$/,
        use: [
          { loader: 'style-loader', options: { injectType: 'singletonStyleTag', attributes: { 'data-cke': true } } },
          'css-loader',
        ],
      },
    ],
  },
};

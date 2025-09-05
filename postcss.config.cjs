// postcss.config.cjs
// PostCSS config for lg-glass
// Uses Browserslist from .browserslistrc

const isProd = process.env.NODE_ENV === 'production';

module.exports = {
  map: isProd ? false : { inline: false, annotation: true },
  plugins: [
    // Resolve @import in CSS
    require('postcss-import'),

    // Native-like nesting
    require('postcss-nesting'),

    // Modern CSS features with fallback output
    require('postcss-preset-env')({
      stage: 1,
      features: {
        'nesting-rules': true
      },
      autoprefixer: false
    }),

    // Vendor prefixes based on .browserslistrc
    require('autoprefixer'),

    // Minify only in production
    ...(isProd
      ? [
          require('cssnano')({
            preset: ['default', {
              discardComments: { removeAll: true },
              normalizeWhitespace: true
            }]
          })
        ]
      : [])
  ]
};

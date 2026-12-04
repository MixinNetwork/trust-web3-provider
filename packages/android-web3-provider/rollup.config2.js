import { name, dependencies } from './package.json';
import babel from '@rollup/plugin-babel';
import terser from '@rollup/plugin-terser';

const input = './dist/index.js';

// Android and iOS ship the same bundle.
const outputFiles = [
  '../../android/lib/src/main/res/raw/mixin_min.js',
  '../ios-web3-provider/swift/mixin-min.js',
  '../../dist/mixin-min.js',
];

const plugins = [
  babel({
    babelHelpers: 'bundled',
    extensions: ['.js'],
    presets: [
      [
        '@babel/preset-env',
        {
          targets: { chrome: '67', ios: '15' },
          useBuiltIns: false,
        },
      ],
    ],
  }),

  terser(),
];

function createConfig(packageName) {
  return [
    {
      input,
      plugins,
      output: outputFiles.map((file) => ({
        file,
        format: 'umd',
        name: packageName,
        sourcemap: false,
        extend: true,
      })),
    },
  ];
}

export default createConfig(name, Object.keys(dependencies));

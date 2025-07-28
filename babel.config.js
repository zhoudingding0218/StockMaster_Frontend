module.exports = {
  presets: [
    [
      '@vue/cli-plugin-babel/preset',
      {
        useBuiltIns: 'entry', 
        corejs: 3
      }
    ]
  ],
  env: {
    development: {
      plugins: ['dynamic-import-node']
    }
  }
}

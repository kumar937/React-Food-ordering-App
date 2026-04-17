module.exports = {
  presets: [
    ['@babel/preset-env', {targets: {node: 'current'}}],
    ['@babel/preset-react',{runtime:'automatic'}]
  ],
}; 
//parcel already uses Babel inside it with ots own configuration so if we use without modifying existing then Parcel will confuse
//Now we are specifyinbg in thois file to put this configuration inside the existing config of parcel
//Babel is a popular transpiler for JavaScript, with a large plugin ecosystem. Using Babel with Parcel works the same way as using it standalone or with other build tools. Create a Babel config file such as .babelrc and Parcel will pick it up automatically.
//If you have an existing project with a Babel config containing only the above presets, you may be able to remove it. This can significantly improve build performance since Parcel’s builtin transpiler is much faster than Babel.
//http://parceljs.org/languages/javascript/ search for Babel

//Solution:
//(.parcelrc) this will overcome the conflict between Parcel inbuilt Babel configuration vs babel.config.js configuration which we defined for our testing purpose
// this will disable Babel default transpilation in Parcel
function injectJSFile(src) {
  let script = document.createElement('script');
  script.setAttribute('type', 'text/javascript');
  script.setAttribute('id', 'test-injected-js');
  script.addEventListener('load', () => {
      console.log(
          '%c target 2025-26.B script loaded succesfully! ',
          'background: #222; color: #bada55;font-size: 25px;'
      ); 
  });
  script.addEventListener('error', error => {
      console.log(
          '%c target 2025-26.B error while loading script! ',
          'background: #222; color: #f44336;font-size: 25px;'
      );
  });
  script.src = src; 
  document.body.append(script);
}
function injectCSSFile(src) {
  let link = document.createElement('link');
  link.setAttribute('type', 'text/css');
  link.setAttribute('id', 'test-injected-css');
  link.setAttribute('rel', 'stylesheet');
  link.addEventListener('load', () => {
      console.log(
          '%c target 2025-26.B css loaded succesfully! ',
          'background: #222; color: #bada55;font-size: 25px;'
      );
  });
  link.addEventListener('error', error => {
      console.log(
          '%c target 2025-26.B error while loading css! ',
          'background: #222; color: #f44336;font-size: 25px;'
      );
  });
  link.href = src;
  document.head.append(link);   
}
injectCSSFile('http://localhost:8080/dist/styles.css');
injectJSFile('http://localhost:8080/dist/bundle.js');

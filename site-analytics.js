/* Spark & Co. Timepieces — analytics configuration.
 * To enable Google Analytics 4, replace the empty value with your own
 * GA4 Measurement ID (format: G-XXXXXXXXXX).
 * No third-party analytics script is requested while this is blank.
 * Search Console verification uses the separate Google-supplied HTML meta tag
 * or DNS TXT record; see GOOGLE-SETUP.md.
 */
(function(){
  'use strict';
  var measurementId = ''; // Enter the real GA4 Measurement ID here
  if (!/^G-[A-Z0-9]+$/i.test(measurementId)) return;
  window.dataLayer=window.dataLayer||[];
  window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
  window.gtag('js',new Date());
  window.gtag('config',measurementId);
  var script=document.createElement('script');
  script.async=true;
  script.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(measurementId);
  document.head.appendChild(script);
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');
    if(!a)return;
    if(a.href.startsWith('sms:')||a.href.startsWith('tel:')){
      window.gtag('event','contact_click',{method:a.protocol.replace(':','')});
    }else if(a.getAttribute('href')&&a.getAttribute('href').startsWith('inquire.html')){
      window.gtag('event','watch_inquiry_open');
    }
  });
  document.querySelectorAll('form[action*="formspree.io"]').forEach(function(form){
    form.addEventListener('submit',function(){
      window.gtag('event','form_submit_attempt',{form_name:form.id||'watch_request'});
    });
  });
})();

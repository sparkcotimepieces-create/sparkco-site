/* Spark & Co. Timepieces — Google Analytics 4.
 * Measurement ID supplied by website owner: G-P3B32642W0
 * Google Search Console verification is separate; see GOOGLE-SETUP.md.
 */
(function(){
  'use strict';
  var measurementId = 'G-P3B32642W0';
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
    if(a.hostname==='wa.me'&&a.pathname==='/17038890333'){
      window.gtag('event','contact_click',{method:'whatsapp'});
    }else if(a.href.startsWith('sms:')||a.href.startsWith('tel:')){
      window.gtag('event','contact_click',{method:a.protocol.replace(':','')});
    }else if(a.getAttribute('href')&&a.getAttribute('href').startsWith('inquire.html')){
      window.gtag('event','watch_inquiry_open');
    }
  });
  // Count a lead only after the form provider confirms success.
  // Never send form field values, names, emails, or watch-specific messages to Analytics.
  document.addEventListener('spark:lead-success',function(event){
    var type=event.detail&&event.detail.type||'website_inquiry';
    if (!['Inventory Inquiry','Watch Purchase Offer','Find a Watch Request','Contact Inquiry','Consignment Request'].includes(type)) type='website_inquiry';
    window.gtag('event','generate_lead',{lead_type:type,form_page:window.location.pathname});
  });
  document.querySelectorAll('form[action*="formspree.io"]').forEach(function(form){
    form.addEventListener('submit',function(){
      window.gtag('event','form_submit_attempt',{form_name:form.id||'watch_request'});
    });
  });
})();

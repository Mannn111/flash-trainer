/* Independent seasonal presentation preferences, separate from study data. */
(() => {
  'use strict';
  const prefix='flash-seasonal-v1-',root=document.documentElement;
  const keys={holiday:prefix+'holiday',snow:prefix+'snow'};
  const now=new Date(),month=now.getMonth(),day=now.getDate();
  const seasonal=(month===11&&day>=20)||(month===0&&day<=14);
  function read(key){
    try{const value=localStorage.getItem(key);if(value==='on'||value==='off')return value==='on';}catch{}
    return seasonal;
  }
  const settings={holiday:read(keys.holiday),snow:read(keys.snow)};
  function render(){
    root.dataset.flashHoliday=settings.holiday?'on':'off';
    root.dataset.flashSnow=settings.snow?'on':'off';
    for(const input of document.querySelectorAll('[data-flash-holiday-toggle]')){
      input.checked=settings[input.dataset.flashHolidayToggle];
    }
  }
  function bind(){
    render();
    for(const input of document.querySelectorAll('[data-flash-holiday-toggle]')){
      input.addEventListener('change',()=>{
        const type=input.dataset.flashHolidayToggle;
        settings[type]=input.checked;
        try{localStorage.setItem(keys[type],input.checked?'on':'off')}catch{}
        render();
      });
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',bind,{once:true});else bind();
  window.addEventListener('storage',event=>{
    for(const type of ['holiday','snow'])if(event.key===keys[type]||event.key===null){
      settings[type]=read(keys[type]);
    }
    render();
  });
})();

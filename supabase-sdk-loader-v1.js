(()=>{
'use strict';
if(window.__STUDIHOME_SUPABASE_SDK_LOADER__)return;
window.__STUDIHOME_SUPABASE_SDK_LOADER__=true;
const sources=[
 '/vendor/supabase.umd.js?v=2.115.0',
 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.115.0/dist/umd/supabase.js'
];
let i=0;
function load(){
 if(window.supabase?.createClient){window.dispatchEvent(new CustomEvent('studihome:supabase-sdk-ready'));return;}
 if(i>=sources.length){window.dispatchEvent(new CustomEvent('studihome:supabase-sdk-failed'));return;}
 const s=document.createElement('script');
 s.src=sources[i++];
 s.onload=()=>{if(window.supabase?.createClient)window.dispatchEvent(new CustomEvent('studihome:supabase-sdk-ready'));else load()};
 s.onerror=load;
 document.head.appendChild(s);
}
load();
})();

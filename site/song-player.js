export const SONG_URI='spotify:track:3UVVDIkcEJSqpUcTIpC8b4';
export function playbackIsActive(data){return data?.isPaused===false&&data?.isBuffering!==true&&(!(data?.duration>0)||!(data?.position>=data.duration));}
if(typeof document!=='undefined'){
const card=document.getElementById('song-card'),button=document.getElementById('song-toggle'),wrap=document.getElementById('song-embed-wrap'),status=document.getElementById('song-status');
const artwork=document.querySelector('.song-art img');
function artworkFailed(){if(artwork)artwork.hidden=true;}
artwork?.addEventListener('error',artworkFailed);if(artwork?.complete&&!artwork.naturalWidth)artworkFailed();
let controller,pending=false;
function reflectPlayback(data){const playing=playbackIsActive(data);card.classList.toggle('is-playing',playing);button.setAttribute('aria-label',playing?'Pause Technicolor':'Play Technicolor');button.setAttribute('aria-pressed',String(playing));if(playing)status.textContent='';}
function loadPlayer(){return new Promise((resolve,reject)=>{
 let settled=false;
 const fail=()=>{if(settled)return;settled=true;clearTimeout(timer);controller?.destroy();controller=undefined;wrap.hidden=true;wrap.innerHTML='<div id="song-embed"></div>';document.getElementById('spotify-api')?.remove();reject(new Error('Spotify is taking a while. Try again or open the song below.'));};
 const timer=setTimeout(fail,15000);
 window.onSpotifyIframeApiReady=api=>{if(settled)return;wrap.hidden=false;api.createController(document.getElementById('song-embed'),{uri:SONG_URI,width:320,height:152},created=>{
  controller=created;wrap.querySelector('iframe')?.setAttribute('loading','eager');created.addListener('playback_update',event=>reflectPlayback(event.data));created.addListener('ready',()=>{if(settled)return;settled=true;clearTimeout(timer);const frame=wrap.querySelector('iframe');frame?.setAttribute('title','Technicolor by Kudasaibeats on Spotify');frame?.setAttribute('aria-hidden','true');frame?.setAttribute('tabindex','-1');resolve(created);});
 });};
 const script=document.createElement('script');script.id='spotify-api';script.src='https://open.spotify.com/embed/iframe-api/v1';script.async=true;script.onerror=fail;document.body.append(script);
});}
button?.addEventListener('click',async()=>{
 if(pending)return;
 if(controller){if(card.classList.contains('is-playing'))controller.pause();else controller.play();return;}
 pending=true;button.disabled=true;status.textContent='Loading Spotify…';
 try{const player=await loadPlayer();status.textContent='';player.play();}catch(error){status.textContent=error.message;}finally{pending=false;button.disabled=false;}
});

}

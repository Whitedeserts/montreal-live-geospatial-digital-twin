export default function install(app){
  const mount=app.getMount('navigation-help');
  const root=document.createElement('div');root.style.cssText='display:grid;gap:8px';
  const note=document.createElement('p');note.textContent='Use the native on-map navigation toggle to switch between Pan and Rotate. Left-drag pans, right-drag rotates and tilts, and the wheel zooms. / Utilisez le contrôle natif pour Basculer entre Déplacer et Pivoter.';note.style.cssText='font-size:12px;color:var(--app-text-muted);margin:0;line-height:1.45';
  const row=document.createElement('div');row.style.cssText='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px';
  async function orient(kind){const camera=app.view.camera.clone();if(kind==='north')camera.heading=0;if(kind==='top'){camera.heading=0;camera.tilt=0;}if(kind==='oblique')camera.tilt=60;try{await app.view.goTo(camera,{duration:650});}catch(error){if(error.name!=='AbortError'&&!String(error.message).includes('interrupt'))throw error;}return{kind,heading:app.view.camera.heading,tilt:app.view.camera.tilt};}
  for(const [kind,label] of [['north','North / Nord'],['top','Top / Dessus'],['oblique','Oblique / Incliné']]){const button=document.createElement('calcite-button');button.textContent=label;button.scale='s';button.appearance='outline';button.width='full';button.dataset.view=kind;const click=()=>void orient(kind);button.addEventListener('click',click);app.onCleanup(()=>button.removeEventListener('click',click));row.append(button);}
  const tip=document.createElement('p');tip.textContent='Home returns to the saved Montréal overview. On touch: drag to pan, pinch to zoom, and twist or two-finger drag to rotate/tilt. / Accueil retourne à la vue enregistrée.';tip.style.cssText='font-size:11px;color:var(--app-text-dim);margin:0;line-height:1.4';
  root.append(note,row,tip);mount.replaceChildren(root);
  app.actions.register('set-scene-orientation',({kind})=>orient(kind));
  app.onCleanup(()=>mount.replaceChildren());
}
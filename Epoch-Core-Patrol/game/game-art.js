// Teacher-only renderer extension. Geometry, interaction and pack data stay intact.
const EpochArt = (() => {
  const cache = new Map();
  const defaults = {floor:'assets/floor-stone.png',wall:'assets/wall-stone.png',npc:'assets/npc-male-1.png',portal:'assets/portal-violet.png',exit:'assets/exit-door.png',savePoint:'assets/save-crystal.png',submitPoint:'assets/submitpoint-quest-scroll.png'};
  // Missing entries keep the original shapes until the lesson adds them.
  const options = {enabled:true, ...(typeof GAME_ART === 'object' ? GAME_ART : {}), npcSet:null};
  const failures=[];
  function entry(id) {
    const valid = typeof id === 'string' && /^assets\/[a-z0-9-]+\.png$/.test(id);
    if(!valid){if(!failures.includes(String(id)))failures.push(String(id));return {ready:false};}
    if(!cache.has(id)) {
      const record={image:new Image(), ready:false}; cache.set(id,record);
      record.image.onload=()=>{record.ready=record.image.naturalWidth===32 && record.image.naturalHeight===32; if(!record.ready) failures.push(id);};
      record.image.onerror=()=>failures.push(id);
      record.image.src=id;
    }
    return cache.get(id);
  }
  function paint(ctx,id,x,y,w,h) {
    if(!options.enabled || !id)return false;
    const r=entry(id);if(!r.ready)return false;
    ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(r.image,x,y,w,h);ctx.restore();return true;
  }
  function tile(ctx,role,x,y,size){return paint(ctx,options[role],x,y,size,size);}
  function object(ctx,item,index,ox,oy){
    const id=item.type==='npc' && options.npcSet!==null ? 'assets/npc-'+(options.npcSet?'female':'male')+'-'+((index%3)+1)+'.png' : options[item.type];
    return id?paint(ctx,id,ox+item.x,oy+item.y,item.width,item.height):false;
  }
  function configure(patch){for(const [key,value] of Object.entries(patch)){options[key]=key in defaults && typeof value==='string' && !value.includes('/') ? 'assets/'+value+'.png' : value;}}
  function label(ctx,item,ox,oy) {
    const text={npc:'Talk',portal:'Portal',exit:'Menu',savePoint:'Save',submitPoint:'Review'}[item.type]; if(!text)return;
    ctx.save();ctx.font='bold 12px Arial';ctx.textAlign='center';
    const x=ox+item.x+item.width/2,y=oy+item.y-6,w=ctx.measureText(text).width+10;
    ctx.fillStyle='#142b32';ctx.fillRect(x-w/2,y-12,w,16);ctx.fillStyle='#fff9e5';ctx.fillText(text,x,y);ctx.restore();
  }
  return {tile,object,label,configure,options,cache,failures,entry,paint};
})();
window.EpochArt = EpochArt;

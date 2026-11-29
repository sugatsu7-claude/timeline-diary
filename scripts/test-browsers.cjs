const {spawnSync}=require('node:child_process'),path=require('node:path');
for(const file of ['motion-performance','mobile-motion-render','motion','feedback','sheet-open','theme','theme-auto','icons','ambience','appearance','tag-manager','backup-ui','ui-polish','search-clear','text-layout','photo-strip','map-picker','editor-layout','location','settings','setup','pwa','cards','authors','pagination','media','incremental','reliability','sync-reliability','backup-storage','photo-cache','entry-time','updates']){
 const result=spawnSync(process.execPath,[path.join(__dirname,'..','tests',file+'.test.cjs')],{stdio:'inherit',env:process.env});
 if(result.status!==0)process.exit(result.status||1);
}

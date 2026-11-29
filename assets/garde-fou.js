/* ============================================================
   ALIDADE — garde-fou de resources.js
   Si resources.js contient une erreur de frappe, le site ne
   plante plus :
   1. les virgules oubliées sont rajoutées à l'affichage ;
   2. un bandeau indique la ligne à corriger dans resources.js.
   Ce fichier ne se modifie pas.
   ============================================================ */
(function(){
  "use strict";
  var err=null;
  window.addEventListener("error",function(e){
    if(e&&e.filename&&/resources\.js(\?|$)/.test(e.filename)&&!err)err={line:e.lineno,msg:String(e.message||"")};
  },true);

  function banner(html,grave){
    function show(){
      var b=document.createElement("div");
      b.setAttribute("role","alert");
      b.style.cssText="position:sticky;top:0;z-index:50;margin:0 0 12px;padding:10px 14px;border-radius:4px;font:14px/1.45 system-ui,sans-serif;"+
        (grave?"background:#FBE3DF;color:#5A1A12;border:1px solid #C9533F":"background:#FBF1D8;color:#4A3808;border:1px solid #C9A23F");
      b.innerHTML=html;
      document.body.insertBefore(b,document.body.firstChild);
    }
    if(document.body)show();else document.addEventListener("DOMContentLoaded",show);
  }
  function esc(s){return String(s).replace(/[&<>]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;"}[c];});}

  /* Virgules oubliées : entre « } » ou « ] » ou un texte "…" en fin de ligne, et la ligne suivante qui ouvre « { » ou un champ « nom: » */
  function repair(src){
    var lines=src.split("\n"),fixed=[];
    function nextCode(i){for(var j=i+1;j<lines.length;j++){var t=lines[j].trim();if(t&&t.indexOf("//")!==0)return {j:j,t:t};}return null;}
    var inComment=false;
    for(var i=0;i<lines.length;i++){
      var raw=lines[i],t=raw.trim();
      if(inComment){if(t.indexOf("*/")>=0)inComment=false;continue;}
      if(t.indexOf("/*")===0&&t.indexOf("*/")<0){inComment=true;continue;}
      if(!t||t.indexOf("//")===0)continue;
      var end=t.replace(/\/\/.*$/,"").trim();
      if(!/[}\]"]$/.test(end))continue;
      var n=nextCode(i);if(!n)continue;
      if(/^\{/.test(n.t)||/^[A-Za-z_$][\w$]*\s*:/.test(n.t)||/^"[^"]*"\s*:/.test(n.t)){
        lines[i]=raw.replace(/([}\]"])(\s*(\/\/.*)?)$/,"$1,$2");fixed.push(i+1);
      }
    }
    return {src:lines.join("\n"),fixed:fixed};
  }

  window.ALIDADE_CHECK=function(){
    if(window.ALIDADE&&window.ALIDADE.resources)return;
    var src=null;
    try{var x=new XMLHttpRequest();x.open("GET","assets/resources.js",false);x.send(null);if(x.status===200||x.status===0)src=x.responseText;}catch(e){}
    var where=err?" (ligne "+err.line+")":"";
    if(src){
      var r=repair(src);
      try{
        new Function(r.src)();
        if(window.ALIDADE&&window.ALIDADE.resources){
          banner("<strong>resources.js : virgule oubliée</strong>, ligne"+(r.fixed.length>1?"s ":" ")+r.fixed.join(", ")+
            ". Le site l'a rajoutée à l'affichage ; corrigez-la dans le fichier : chaque bloc <code>{ … }</code> d'une liste se termine par une virgule, sauf le dernier.",false);
          return;
        }
      }catch(e2){}
      var lines=src.split("\n"),ln=err&&err.line?err.line:0,ctx="";
      if(ln){for(var k=Math.max(1,ln-2);k<=Math.min(lines.length,ln+1);k++)ctx+=(k===ln?"→ ":"  ")+k+"  "+esc(lines[k-1])+"\n";}
      banner("<strong>resources.js contient une erreur"+where+"</strong> : la carte ne peut pas s'afficher. "+
        "Cherchez autour de cette ligne une accolade <code>}</code> ou un crochet <code>]</code> manquant, ou une virgule en trop ou en moins."+
        (ctx?"<pre style=\"margin:8px 0 0;overflow-x:auto;font:12px/1.4 ui-monospace,Menlo,monospace\">"+ctx+"</pre>":"")+
        (err?"<div style=\"opacity:.75;font-size:12px\">Message du navigateur : "+esc(err.msg)+"</div>":""),true);
    }else{
      banner("<strong>resources.js est introuvable ou illisible</strong>"+where+".",true);
    }
    if(!window.ALIDADE)window.ALIDADE={archipelagos:[],resources:[]};
  };
})();

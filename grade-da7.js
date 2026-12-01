/* grade-da7.js — DA v7 passe 07 (Design & 3D, 25.11.2026) : étalonnage « Noël lumineux, doux pour les yeux ».
   Couche SÉPARABLE : n'agit que sur le canvas du monde (#c) via un filtre SVG + une vignette CSS très légère.
   Le HUD, les fenêtres et le texte HTML ne sont PAS filtrés. Rien dans le code du jeu n'est modifié.
   Couper : ?grade=0 dans l'URL, ou localStorage 'vdp-grade' = '0', ou retirer la balise <script>.
   Repli sans SVG : ?grade=css (filtre CSS simple, moins fin). */
(function(){
  var q = location.search, ls = null; try { ls = localStorage.getItem('vdp-grade'); } catch(e){}
  if (/[?&]grade=0/.test(q) || ls === '0') return;
  var css = /[?&]grade=css/.test(q) || ls === 'css';
  var NS = 'http://www.w3.org/2000/svg';
  function go(){
    if (!css){
      var s = document.createElementNS(NS, 'svg'); s.setAttribute('width', '0'); s.setAttribute('height', '0'); s.setAttribute('aria-hidden', 'true');
      s.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
      s.innerHTML = '<filter id="vdp-grade" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">'
        + '<feComponentTransfer>'
        + '<feFuncR type="table" tableValues="0 0.0168 0.0354 0.0557 0.0779 0.1019 0.1279 0.1556 0.185 0.2175 0.2536 0.2922 0.3323 0.3727 0.4124 0.4502 0.485 0.5166 0.5461 0.5744 0.6025 0.6314 0.662 0.6956 0.7322 0.77 0.8066 0.8419 0.8773 0.9087 0.9328 0.948 0.955"/>'
        + '<feFuncG type="table" tableValues="0 0.0185 0.0386 0.0604 0.084 0.1093 0.1363 0.1649 0.195 0.2275 0.263 0.3004 0.3391 0.3783 0.417 0.4545 0.49 0.5234 0.5554 0.5867 0.6178 0.6493 0.6817 0.7157 0.7516 0.7877 0.8222 0.8547 0.8866 0.9147 0.9367 0.951 0.958"/>'
        + '<feFuncB type="table" tableValues="0.02 0.0416 0.0648 0.0898 0.1166 0.1454 0.1758 0.2074 0.24 0.2742 0.3103 0.3479 0.3862 0.4247 0.4628 0.4997 0.535 0.5687 0.6016 0.6338 0.6654 0.6967 0.7276 0.7586 0.7895 0.8197 0.8484 0.8761 0.9034 0.9269 0.9435 0.9547 0.962"/>'
        + '</feComponentTransfer><feColorMatrix type="saturate" values="1.2"/></filter>';
      document.body.appendChild(s);
    }
    var st = document.createElement('style'); st.id = 'vdp-grade-css';
    st.textContent = (css ? '#c{filter:contrast(1.05) saturate(1.12) brightness(.975)}' : '#c{filter:url(#vdp-grade)}')
      + '#vdp-vig{position:fixed;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse 75% 70% at 50% 46%,rgba(18,28,58,0) 55%,rgba(18,28,58,.13) 100%)}'
      + 'body.sheet-open #vdp-vig,body.in-game #vdp-vig{display:none}';
    document.head.appendChild(st);
    var v = document.createElement('div'); v.id = 'vdp-vig'; var c = document.getElementById('c');
    if (c && c.parentNode) c.parentNode.insertBefore(v, c.nextSibling); else document.body.appendChild(v);
  }
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go);
})();

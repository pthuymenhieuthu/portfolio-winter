// Compact only the questionnaire embedded in the portfolio, not the live site.
export const affinaPreviewLayout = `<style>
body:has(.quizp-page-card[data-quizp-page-step^="buoc-"]) { margin:0!important; height:100dvh; overflow:hidden; }
.affina-quiz-webview-main:has(.quizp-page-card[data-quizp-page-step^="buoc-"]) { padding:8px!important; height:100dvh; box-sizing:border-box; overflow:hidden; }
.quizp-page-shell:has([data-quizp-page-step^="buoc-"]) { display:flex; justify-content:center; align-items:flex-start; width:100%; }
.quizp-page-card[data-quizp-page-step^="buoc-"] { flex:none; min-height:0!important; max-width:880px; }
[data-quizp-page-step^="buoc-"] .quizp-header { padding:12px 20px!important; }
[data-quizp-page-step^="buoc-"] .quizp-progress { height:5px; margin-bottom:8px; }
[data-quizp-page-step^="buoc-"] .quizp-step { font-size:14px; line-height:1.4; }
[data-quizp-page-step^="buoc-"] .quizp-body { min-height:0!important; padding:16px 20px!important; }
[data-quizp-page-step^="buoc-"] .quizp-title { margin-bottom:16px; }
[data-quizp-page-step^="buoc-"] .quizp-title h2 { font-size:22px; line-height:1.2; margin-bottom:8px; }
[data-quizp-page-step^="buoc-"] .quizp-title p { font-size:14px; line-height:1.4; margin:0; }
[data-quizp-page-step^="buoc-"] .quizp-box-wrap,[data-quizp-page-step^="buoc-"] .quizp-form-wrap { padding:0; }
[data-quizp-page-step^="buoc-"] .row { --bs-gutter-x:12px; --bs-gutter-y:8px; }
[data-quizp-page-step^="buoc-"] .quizp-option { min-height:48px!important; padding:8px 12px!important; gap:12px; border-radius:12px; }
[data-quizp-page-step^="buoc-"] .quizp-option strong { font-size:15px!important; line-height:1.3; }
[data-quizp-page-step^="buoc-"] .quizp-option small { font-size:12px; line-height:1.3; margin-top:4px; white-space:normal; overflow:visible; text-overflow:clip; }
[data-quizp-page-step^="buoc-"] #quizpInsuranceOptions .quizp-option { grid-template-columns:24px minmax(0,1fr) auto 20px; column-gap:10px; }
[data-quizp-page-step^="buoc-"] .quizp-icon { width:24px!important; height:24px!important; }
[data-quizp-page-step^="buoc-"] .quizp-icon svg,[data-quizp-page-step^="buoc-"] .quizp-icon img { width:24px!important; height:24px!important; }
[data-quizp-page-step^="buoc-"] .quizp-option-badge { font-size:11px!important; padding:4px 6px!important; }
[data-quizp-page-step^="buoc-"] .quizp-option input { width:20px; height:20px; flex-shrink:0; }
[data-quizp-page-step^="buoc-"] .quizp-next-btn { height:44px; min-height:44px; padding:10px 20px; margin:16px auto 0!important; font-size:15px; width:min(320px,100%); display:flex; }
[data-quizp-page-step^="buoc-"] .quizp-step-note { font-size:12px; line-height:1.4; margin:10px 0 0; }
[data-quizp-page-step^="buoc-"] .quizp-footer { min-height:0; padding:10px 20px; gap:12px; }
[data-quizp-page-step^="buoc-"] .quizp-footer-actions { gap:12px; }
[data-quizp-page-step^="buoc-"] .quizp-footer-actions a { font-size:12px; }
[data-quizp-page-step^="buoc-"] .quizp-label { font-size:15px; margin-bottom:8px; }
[data-quizp-page-step^="buoc-"] .mb-5 { margin-bottom:16px!important; }
[data-quizp-page-step^="buoc-"] .quizp-select { min-height:44px; height:44px; font-size:15px; }
[data-quizp-page-step^="buoc-"] .quizp-company-box { margin-top:16px; padding:12px; }
[data-quizp-page-step^="buoc-"] .quizp-company-box h3 { font-size:16px; margin-bottom:6px; }
[data-quizp-page-step^="buoc-"] .quizp-company-box p { font-size:12px; line-height:1.4; margin-bottom:10px; }
[data-quizp-page-step^="buoc-"] .quizp-provider-control { min-height:44px; padding:8px 12px; font-size:14px; }
[data-quizp-page-step^="buoc-"] .quizp-error:empty { display:none; }
@media(max-width:767px) {
  [data-quizp-page-step="buoc-2"] .quizp-form-wrap>.row:has(input[type="radio"]),[data-quizp-page-step="buoc-3"] .quizp-box-wrap>.row:first-child { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); }
  [data-quizp-page-step^="buoc-"] .quizp-title h2 { font-size:20px; }
  [data-quizp-page-step^="buoc-"] .quizp-body { padding:14px!important; }
  [data-quizp-page-step^="buoc-"] .quizp-footer { flex-wrap:wrap; }
}
</style><script>
document.addEventListener('DOMContentLoaded',function(){
  var card=document.querySelector('.quizp-page-card[data-quizp-page-step^="buoc-"]');
  if(!card)return;
  var shell=card.parentElement,pending=false;
  function fit(){
    pending=false;
    card.style.width=Math.min(880,shell.clientWidth)+'px';
    var scale=Math.min(1,(window.innerHeight-16)/Math.max(1,card.offsetHeight));
    var next=String(Math.floor(scale*1000)/1000);
    if(card.style.zoom!==next)card.style.zoom=next;
  }
  function schedule(){if(!pending){pending=true;requestAnimationFrame(fit);}}
  new ResizeObserver(schedule).observe(card);
  new MutationObserver(schedule).observe(card,{childList:true,subtree:true});
  window.addEventListener('resize',schedule);
  document.fonts.ready.then(schedule);
  schedule();
});
</script>`;

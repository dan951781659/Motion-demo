// Shared by the device review builds. Device state and commands belong to each controller.
function renderBedFoldGuide(t, unlock, back) {
  const bed = '<g fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="2"><path d="M18 72V18h10v54M28 65h170v8H28zM38 74v5m148-5v5"/><rect x="40" y="58" width="125" height="7" rx="3"/></g>';
  function diagram(content, label) {
    return '<svg viewBox="0 0 300 94" role="img" aria-label="'+label+'">'+bed+content+'</svg>';
  }
  const clip = diagram('<g fill="none" stroke="var(--d-primary)" stroke-width="2"><circle cx="47" cy="65" r="5"/><path d="M52 62l32-23h111" stroke-dasharray="3 3"/><circle cx="237" cy="46" r="39"/><ellipse cx="252" cy="60" rx="9" ry="6"/><path d="M240 39l-9-12q-4-5-8-1l-5 4q-4 3 0 8l10 12q4 4 8 0l4-4m-2-6-9 2M217 27l-7-8m0 6v-6h6"/></g>',t('挂扣脱离床体连接环','Clip moving away from the bed ring'));
  const bar = diagram('<g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m55 58 13-23h12" stroke="currentColor" stroke-dasharray="4 5"/><path d="m117 58 13-23h12M85 43h25m-5-4 5 4-5 4" stroke="var(--d-primary)"/></g><g fill="currentColor" font-size="11"><text x="5" y="92">'+t('立柱','Upright')+'</text><text x="174" y="92">'+t('床尾','Foot end')+'</text></g>',t('脚蹬杆从立柱一侧移向床尾最后一档','Move the footbar away from the upright toward the foot end'));
  function step(art,title,description) {
    return '<li>'+art+'<h3>'+title+'</h3><p>'+description+'</p></li>';
  }
  return '<section class="fold-guide"><h2>'+t('收起前准备','Before folding')+'</h2><ol>'
    +step(clip,t('1. 解开绳索挂扣','1. Detach the rope clip'),t('将普拉提绳索的挂扣从床体连接环上取下。','Unclip the Pilates rope from the ring on the bed.'))
    +step(bar,t('2. 将脚蹬杆调至最后一档','2. Move the footbar to its last position'),t('沿远离立柱的方向，将脚蹬杆调到最靠近床尾的档位。','Move the footbar away from the upright to the position nearest the foot end.'))
    +'</ol><footer>'+btn(t('解锁并推回','Unlock and push back'),unlock)+btn(t('返回','Back'),back,'secondary')+'</footer></section>';
}

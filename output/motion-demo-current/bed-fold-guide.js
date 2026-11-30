function bedFlowFooter(t, back, action) {
  const backButton = back ? btn(t('返回','Back'), back, 'secondary') : '';
  if (!backButton && !action) return '';
  return '<footer class="bed-flow-footer">'+backButton+action+'</footer>';
}

// Shared by the device review builds. Device state and commands belong to each controller.
function renderBedFoldGuide(t, unlock, back) {
  // The overview and detail share a pillar-left orientation. Only the bar rotates.
  const blue = '#1264c6';
  function detail(x, y, drawing) {
    return `<g fill="none" stroke="${blue}" stroke-width="2">
      <circle cx="${x}" cy="${y}" r="5"/>
      <path d="M${x+4} ${y-4} L169 83 L187 77" stroke-dasharray="4 3"/>
      <circle cx="234" cy="65" r="50" fill="#f8fbff" stroke="#91afd4"/>
    </g><g transform="translate(234 65)" stroke-linecap="round" stroke-linejoin="round">${drawing}</g>`;
  }
  const hook = `<g fill="none" stroke-width="4">
    <ellipse cx="15" cy="19" rx="12" ry="8" stroke="#67788b"/>
    <path d="M3 -4l-13-16q-3-4-7-1l-5 4q-4 3-1 7l13 16q3 4 7 1l5-4m-1-7-10 2" stroke="${blue}"/>
    <path d="M-22 -19l-7-8m0 8v-8h8" stroke="${blue}"/>
  </g>`;
  const clip = BedArt.svg('preparation', {
    overlay:detail(96,146,hook), label:t('挂扣脱离床体连接环','Clip moving away from the bed ring')
  });
  const arm = 'M0 0L0 -34q0-3 3-3h7';
  const target = `<path d="${arm}" transform="rotate(-48)" fill="none" stroke="${blue}" stroke-width="4"/>`;
  const seats = [48,16,-16,-48].map(angle =>
    `<circle transform="rotate(${angle})" cx="0" cy="-18" r="3" fill="${angle===-48?blue:'#fff'}" stroke="${angle===-48?blue:'#61748a'}" stroke-width="1.6"/>`
  ).join('');
  const mechanism = `<g transform="translate(0 16)">
    <path d="M-19 1a19 19 0 0 1 38 0v5h-38z" fill="#dbe3ec"/>
    <path d="${arm}" transform="rotate(48)" fill="none" stroke="#73849a" stroke-dasharray="4 4" stroke-width="3"/>
    ${target}${seats}<circle r="4" fill="#2a3b52" stroke="white" stroke-width="1.5"/>
    <path d="M26 -37A46 46 0 0 0 -26 -37l7 0m-7 0 3-7" fill="none" stroke="${blue}" stroke-width="2.5"/>
  </g>`;
  const bar = BedArt.svg('preparation', {
    overlay:`<g transform="translate(90 144) scale(.6)">${target}</g>`+detail(90,144,mechanism),
    label:t('脚蹬杆绕立柱侧固定转轴向床面外旋转，四个卡位中高亮最外侧一档。','The footbar rotates about a fixed pivot at the upright. The outermost of four notches is highlighted.')
  });
  function step(art,title,description) {
    return '<li>'+art+'<h3>'+title+'</h3><p>'+description+'</p></li>';
  }
  return '<section class="fold-guide"><h2>'+t('收起前准备','Before folding')+'</h2><ol>'
    +step(clip,t('1. 解开绳索挂扣','1. Detach the rope clip'),t('将普拉提绳索的挂扣从床体连接环上取下。','Unclip the Pilates rope from the ring on the bed.'))
    +step(bar,t('2. 向外转动脚蹬杆','2. Rotate the footbar outward'),t('将脚蹬杆向远离床面的方向转动，卡入最外侧档位。','Rotate the footbar away from the bed surface and seat it in the outermost notch.'))
    +'</ol>'+bedFlowFooter(t,back,btn(t('解锁并推回','Unlock and push back'),unlock))+'</section>';
}

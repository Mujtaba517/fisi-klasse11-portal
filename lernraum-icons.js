const glyphs = {
 home:'<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
 book:'<path d="M12 6C9 4 5 4 2 4.7v14c3-1 7-.6 10 1.3 3-1.9 7-2.3 10-1.3v-14C19 4 15 4 12 6Zm0 0v14"/>',
 cards:'<rect x="7" y="7" width="14" height="14" rx="3"/><path d="M16 4 7 2a2 2 0 0 0-2.4 1.6L2 15a2 2 0 0 0 2 2.4m7-5.4h6m-6 4h3"/>',
 training:'<path d="m3 17 12-12 4 4L7 21l-5 1ZM13 7l4 4m-13 5 4 4m9-17 1-1a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3l-1 1zM14 21h7"/>',
 ap:'<rect x="5" y="4.5" width="14" height="17" rx="2.5"/><rect x="9" y="2" width="6" height="5" rx="1.5" fill="var(--surf)"/><path d="m9 14 2 2 4.5-5"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M3 12h18"/>',
 moon:'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
 grad:'<path d="m2 9 10-5 10 5-10 5L2 9Zm4 2.2V17c3.5 2.8 8.5 2.8 12 0v-5.8M22 9v7"/>',
 down:'<path d="m6 9 6 6 6-6"/>',right:'<path d="m9 6 6 6-6 6"/>',
 play:'<path fill="currentColor" stroke="none" d="M6 4.6c0-1.44 1.5-2.19 2.8-1.4l12 7.4a1.65 1.65 0 0 1 0 2.8l-12 7.4c-1.3.8-2.8.03-2.8-1.4z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l3.5 2"/>',
 chart:'<path d="M4 20h16M6 16v-5m6 5V4m6 12V8"/>',
 network:'<rect x="8" y="2" width="8" height="5.6" rx="1.4"/><rect x="2" y="16" width="7" height="5.6" rx="1.2"/><rect x="15" y="16" width="7" height="5.6" rx="1.2"/><path d="M12 8v4m-6.5 4v-4h13v4"/>',
 code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
 chip:'<rect x="5" y="5" width="14" height="14" rx="3"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
 brief:'<rect x="2" y="7" width="20" height="14" rx="3"/><path d="M8 7V5c0-3 8-3 8 0v2m-14 5c6 3.2 14 3.2 20 0m-10 1v3"/>',
 shield:'<path d="m12 2 8 3v6q0 7-8 11-8-4-8-11V5L12 2Z"/><path d="m8 12 3 3 5-6"/>',
 video:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3z"/>',
 layers:'<path d="m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
 close:'<path d="m6 6 12 12M6 18 18 6"/>',yes:'<path d="m4 12 5 5L20 6"/>',
 save:'<path d="M6 21V5c0-3 1-3 3-3h6c2 0 3 0 3 3v16l-6-4Z"/>',
 light:'<path d="M9 17c0-3-4-4-4-9a7 7 0 1 1 14 0c0 5-4 6-4 9Zm1 4h4m-2-4v-6m-2-2 2 2 2-2"/>',
 settings:'<path d="M4 5h16M4 12h16M4 19h16"/><g fill="var(--surf)"><circle cx="9" cy="5" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="9" cy="19" r="2"/></g>'
}
const icon=(key,size=20)=>'<svg class="icon '+key+'" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[key]+'</svg>';
const sunny='<svg class="sunny" aria-hidden="true" width="43" height="37" viewBox="0 0 48 40" fill="none"><g stroke="#E49A26" stroke-width="3" stroke-linecap="round"><path d="M5 31h38M12 36h23M6 20l-4-2m10-5-3-4m14 0V3m11 10 4-5m2 12 5-2"/><path d="M11 30a13 13 0 0 1 26 0" fill="#ffcd5f"/></g></svg>';

function artwork(kind) {
 const start='<svg class="artwork" viewBox="0 0 80 74" fill="none" aria-hidden="true">';
 const star='<path d="M66 4q.8 7 7 8-6 1-7 8-1-7-7-8 6-1 7-8Z" fill="#efb43e"/><circle cx="7" cy="50" r="2" fill="#e7ae4b"/>';
 const svg={
 cards:`<g transform="rotate(-16 32 40)"><rect x="11" y="12" width="39" height="49" rx="6" fill="#8164c8"/><rect x="11" y="10" width="39" height="48" rx="6" fill="#b9a2f5"/><path d="M17 16h25" stroke="#dacffb" stroke-width="2.4" stroke-linecap="round"/></g><g transform="rotate(10 47 39)"><rect x="25" y="15" width="40" height="50" rx="6" fill="#6444ac"/><rect x="25" y="12" width="40" height="50" rx="6" fill="#8664d7"/><rect x="28" y="15" width="34" height="44" rx="4" fill="#f2edff"/><path d="M45 21c1 6 3.5 9 10 10-6.5 1-9 4.5-10 10-1-6-4-9-10-10 6-1 9-4 10-10Z" fill="#a484e7"/><path d="M35 46h20m-20 6h13" stroke="#b096ed" stroke-width="3" stroke-linecap="round"/></g>${star}`,
 quiz:`<ellipse cx="36" cy="63" rx="25" ry="3" fill="#e7bf83" opacity=".3"/><g transform="rotate(9 35 37)"><circle cx="34" cy="37" r="26" fill="#bf5429"/><circle cx="37" cy="35" r="26" fill="#f5864b"/><circle cx="37" cy="35" r="20" fill="#fff5df"/><circle cx="37" cy="35" r="15" fill="#f48148"/><circle cx="37" cy="35" r="9" fill="#fff5df"/><circle cx="37" cy="35" r="4.3" fill="#e66836"/></g><path d="m37 35 28-23" stroke="#604336" stroke-width="3.5" stroke-linecap="round"/><path d="m55 21 2-10L69 2l-1 10 9 2-12 8Z" fill="#f2ab26"/><path d="m55 21 13-9 9 2-12 8Z" fill="#cd7324"/><path d="M9 10v8M5 14h8m50 40v9m-4.5-4.5h9" stroke="#f0b535" stroke-width="2.6" stroke-linecap="round"/>`,
 ap:`<g transform="rotate(-9 35 35)"><rect x="14" y="10" width="43" height="54" rx="6" fill="#306eb0"/><rect x="14" y="7" width="43" height="54" rx="6" fill="#5899dd"/><rect x="18" y="12" width="35" height="45" rx="3" fill="#f3f9ff"/><rect x="26" y="4" width="20" height="11" rx="3" fill="#2c5e99"/><path d="m23 24 2 2 4-5m-6 14 2 2 4-5m-6 14 2 2 4-5" stroke="#4393d3" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M35 24h12M35 35h12M35 46h8" stroke="#a1c8ed" stroke-width="3" stroke-linecap="round"/></g><g transform="rotate(31 56 48)"><rect x="50" y="22" width="10" height="36" rx="2" fill="#efad31"/><path d="M50 58h10l-5 10Z" fill="#f5d399"/><path d="m53 64 2 4 2-4Z" fill="#493728"/><path d="M50 28h10" stroke="#fff2de" stroke-width="3"/><path d="M53 32v24" stroke="#ffd679" stroke-width="3"/></g>${star}`
 };return start+svg[kind]+'</svg>';
}

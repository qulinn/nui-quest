// デフォルトのクマぬいぐるみ（SVGをコードで生成）
const s = '#5a3820'
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="220" viewBox="0 0 200 220">
<g stroke="${s}" stroke-width="3">
<circle cx="58" cy="34" r="18" fill="#c98f56"/><circle cx="142" cy="34" r="18" fill="#c98f56"/>
<circle cx="58" cy="34" r="9" fill="#f0cf9f" stroke="none"/><circle cx="142" cy="34" r="9" fill="#f0cf9f" stroke="none"/>
<ellipse cx="58" cy="196" rx="20" ry="16" fill="#c98f56"/><ellipse cx="142" cy="196" rx="20" ry="16" fill="#c98f56"/>
<ellipse cx="54" cy="140" rx="16" ry="28" fill="#c98f56" transform="rotate(20 54 140)"/>
<ellipse cx="146" cy="140" rx="16" ry="28" fill="#c98f56" transform="rotate(-20 146 140)"/>
<ellipse cx="100" cy="150" rx="50" ry="56" fill="#c98f56"/>
<ellipse cx="100" cy="158" rx="30" ry="38" fill="#f0cf9f" stroke="none"/>
<circle cx="100" cy="74" r="48" fill="#c98f56"/>
<ellipse cx="100" cy="90" rx="22" ry="17" fill="#f0cf9f"/>
<ellipse cx="100" cy="81" rx="7" ry="5" fill="#3a2010" stroke="none"/>
<path d="M100 86 v6 M92 96 q8 6 16 0" fill="none"/>
<circle cx="80" cy="66" r="6" fill="#2a1a10" stroke="none"/><circle cx="120" cy="66" r="6" fill="#2a1a10" stroke="none"/>
<circle cx="82" cy="64" r="2" fill="#fff" stroke="none"/><circle cx="122" cy="64" r="2" fill="#fff" stroke="none"/>
<circle cx="66" cy="84" r="7" fill="#ff9aa8" stroke="none" opacity=".7"/><circle cx="134" cy="84" r="7" fill="#ff9aa8" stroke="none" opacity=".7"/>
<path d="M100 118 l-22 -12 v24 z M100 118 l22 -12 v24 z" fill="#d7301f"/><circle cx="100" cy="118" r="6" fill="#d7301f"/>
</g></svg>`
export const BEAR = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)

import { drawAvatar } from './avatar.mjs';
import { fit, logo, motion, rect, repeat, square } from './svg.mjs';
import { nameGrid, sprite, trail } from './pixels.mjs';
import { hourlyActivity, languageShares, monthlyMomentum, pullRequestInsights, streaks, weekdayRhythm } from './metrics.mjs';

const num = n => n.toLocaleString('en-US');
const title = ({text,p},icon,label) =>
  motion(sprite(icon,38,36,4,p)+text(86,61,label,30),0,'rise');
const sampleLabel = ({p,text},sample,width=630) => sample
  ? text(width-36,59,'Sample data',19,p.muted,'end') : '';
const card = (w,h,alt,body) => ({w,h,alt,body});

const rainDrops = Array.from({length:16},(_,i)=>({
  x:440+(i*53)%810,
  len:34+(i*17)%42,
  dur:(2.6+(i*0.37)%2.2).toFixed(2),
  delay:(-((i*0.51)%4.0)).toFixed(2),
  op:(i%5===0?0.17:0.10).toFixed(2),
  amber:i%6===0,
}));

export function header(c,config,avatar) {
  const {text,p} = c, {name,username,location,role,portfolio} = config;
  const parsed = new URL(portfolio);
  const site = parsed.hostname==='github.com' ? parsed.hostname+parsed.pathname.replace(/\/$/,'') : parsed.hostname;
  const visit = parsed.hostname==='github.com' ? 'Visit GitHub profile' : 'Visit my portfolio';
  const rain = `<defs>
<clipPath id="header-clip"><rect x="2" y="2" width="1276" height="436" rx="20"/></clipPath>
<radialGradient id="amber-glow" cx="1" cy="0" r="0.65">
  <stop offset="0%" stop-color="${p.amber}" stop-opacity="0.16"/>
  <stop offset="100%" stop-color="${p.amber}" stop-opacity="0"/>
</radialGradient>
</defs>
<g clip-path="url(#header-clip)">
  <rect x="2" y="2" width="1276" height="436" fill="url(#amber-glow)"/>
  ${rainDrops.map(d=>`<line class="rain" x1="${d.x}" y1="0" x2="${d.x-14}" y2="${d.len}" stroke="${d.amber?p.amber:p.rain}" stroke-opacity="${d.op}" stroke-width="1.6" stroke-linecap="round" style="--rt:${d.dur}s;--rd:${d.delay}s"/>`).join('')}
</g>`;

  // Corner reticle framing the pixel portrait.
  const b=p.cells[3], a=p.amber;
  const reticle =
    `<path d="M30 48V28h20M374 28h20v20M30 372v20h20M374 392h20v-20" fill="none" stroke="${b}" stroke-width="2.5" stroke-linecap="round"/>`+
    `<rect x="30" y="28" width="6" height="6" rx="1.5" fill="${a}"/>`;

  const dots = `<circle cx="434" cy="49" r="5" fill="${p.amber}"/>`+
    `<circle cx="452" cy="49" r="5" fill="${p.cells[3]}"/>`+
    `<circle cx="470" cy="49" r="5" fill="${p.muted}" fill-opacity="0.5"/>`;

  const handle = '@'+username;
  const handleW = Math.round(handle.length * 14.8);
  const statusPill = rect(1018,32,226,34,p.surface,17,` stroke="${p.border}" stroke-width="1.5"`)+
    `<circle class="pulse-dot" cx="1038" cy="49" r="4.5" fill="${p.ok}"/>`+
    text(1052,54,'AFTER DARK · GMT+7',14,p.muted);

  const linkPill = rect(894,370,350,40,p.surface,10,` stroke="${p.cells[2]}" stroke-width="1.5"`)+
    text(1204,396,site,fit(site,282,18),p.cells[4],'end')+
    `<path d="M1214 395l14-14m-11 0h11v11" fill="none" stroke="${p.amber}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;

  const body = rain +
    rect(30,28,364,364,p.surface,18,` stroke="${p.border}" stroke-width="1.5"`) +
    drawAvatar(avatar,p) + reticle +
    text(212,415,'pixel // 40×40',14,p.muted,'middle') +
    motion(dots + text(492,57,'>_',24,p.amber) + text(532,57,handle,23,p.muted) +
      `<rect class="blink" x="${538+handleW}" y="38" width="11" height="22" rx="2" fill="${p.cells[3]}"/>`,.1,'rise') +
    motion(statusPill,.16,'rise') +
    nameGrid(name,p) +
    motion(text(428,342,role,fit(role,814,27)),.72,'rise') +
    rect(428,358,816,1.5,p.border) +
    motion(sprite('pin',428,378,3.2,p)+text(462,397,location,fit(location,160,20),p.muted)+
      sprite('moon',598,378,3.2,p)+text(632,397,config.os ?? 'macOS · Linux',19,p.muted),.88,'rise') +
    motion(linkPill,.94,'rise');
  return card(1280,440,`${name} (@${username}) — ${role} · ${location} · ${visit}`,body);
}

export function vibe(c,config) {
  const {text,p} = c;
  const items = config.vibe?.items ?? [
    {label:'HOME',value:config.location},
    {label:'DAILY OS',value:'macOS & Linux'},
    {label:'FLOW',value:'Late-night vibe coding'},
    {label:'SWEET SPOT',value:'Small & mid-sized builds'},
  ];
  const scene = `<defs>
<clipPath id="window-clip"><rect x="36" y="96" width="184" height="168" rx="14"/></clipPath>
<linearGradient id="lamp-cone" x1="0.82" y1="0.22" x2="0.45" y2="1">
  <stop offset="0%" stop-color="${p.amber}" stop-opacity="0.34"/>
  <stop offset="100%" stop-color="${p.amber}" stop-opacity="0"/>
</linearGradient>
</defs>
<g clip-path="url(#window-clip)">
  <rect x="36" y="96" width="184" height="168" fill="${p.surface}"/>
  <circle cx="72" cy="128" r="14" fill="${p.amber}"/>
  <circle cx="79" cy="124" r="12" fill="${p.surface}"/>
  <circle cx="104" cy="148" r="3" fill="${p.cells[3]}" fill-opacity="0.6"/>
  <circle cx="122" cy="166" r="4.5" fill="${p.amber}" fill-opacity="0.5"/>
  <circle cx="62" cy="176" r="4" fill="${p.cells[4]}" fill-opacity="0.45"/>
  <circle cx="88" cy="192" r="3" fill="${p.amber}" fill-opacity="0.4"/>
  <circle cx="144" cy="182" r="3.5" fill="${p.cells[3]}" fill-opacity="0.5"/>
  <line x1="128" y1="96" x2="128" y2="264" stroke="${p.border}" stroke-width="2"/>
  <line x1="36" y1="204" x2="220" y2="204" stroke="${p.border}" stroke-width="2"/>
  <polygon points="184,148 118,246 218,246" fill="url(#lamp-cone)"/>
  <rect x="36" y="232" width="184" height="32" fill="${p.cells[0]}"/>
  <rect x="74" y="208" width="52" height="30" rx="4" fill="${p.cells[1]}" stroke="${p.cells[3]}" stroke-width="1.5"/>
  <rect x="66" y="238" width="68" height="5" rx="2.5" fill="${p.cells[3]}"/>
  <line x1="184" y1="150" x2="184" y2="232" stroke="${p.amber}" stroke-width="3"/>
  <rect x="166" y="143" width="36" height="6" rx="3" fill="${p.amber}"/>
  <rect x="172" y="231" width="24" height="5" rx="2" fill="${p.amber}"/>
  ${rainDrops.slice(0,5).map((d,i)=>`<line class="rain" x1="${52+i*30}" y1="96" x2="${44+i*30}" y2="116" stroke="${p.rain}" stroke-opacity="0.22" stroke-width="1.2" style="--rt:${(2.5+i*0.3).toFixed(1)}s;--rd:-${i*0.7}s"/>`).join('')}
</g>
<rect x="36" y="96" width="184" height="168" rx="14" fill="none" stroke="${p.border}" stroke-width="1.8"/>`;

  const rows = items.slice(0,4).map(({label,value},i)=>{
    const y = 122 + i*40;
    return motion(text(244,y,label,14,p.cells[4])+
      text(364,y,value,fit(value,232,17),p.ink),.14+i*.1,'rise');
  }).join('');

  const swatches = [p.cells[1],p.cells[2],p.cells[3],p.cells[4],p.amber,p.ok]
    .map((col,i)=>square(244+i*28,272,20,col,5)).join('');
  const eq = repeat(6,i=>`<rect class="eq" x="${514+i*13}" y="${274}" width="8" height="18" rx="2" fill="${i===5?p.amber:p.cells[3]}" style="--ed:-${(i*0.23).toFixed(2)}s"/>`);

  const body = title(c,'terminal','Space & vibe') +
    text(594,59,'$ neofetch --mini',17,p.muted,'end') +
    scene + rows + swatches + eq;
  const alt = 'Space and vibe — ' + items.map(i=>`${i.label}: ${i.value}`).join(', ');
  return card(630,320,alt,body);
}

export function mindset(c,config) {
  const {text,p} = c;
  const rules = config.mindset ?? [
    'Build whatever genuinely feels fun',
    'Keep things fast, clean & lightweight',
    'Small crews, indie energy, zero ego',
    'Follow curiosity, skip the noise',
  ];
  const accents = [p.amber, p.cells[3], p.cells[4], p.ok];
  const rows = rules.slice(0,4).map((line,i)=>{
    const y = 96 + i*51;
    return motion(
      rect(48,y+11,3,20,accents[i],1.5)+
      text(66,y+27,String(i+1).padStart(2,'0'),16,accents[i])+
      text(102,y+27,line,fit(line,474,17),p.ink),
      .14+i*.11,'rise'
    );
  }).join('');

  const body = title(c,'compass','How I roll') +
    text(594,59,'0x04 // ETHOS',17,p.amber,'end') + rows;
  return card(630,320,'How I roll — '+rules.join('. '),body);
}

const shorten = (value,max) => [...value].length>max ? [...value].slice(0,max-3).join('')+'...' : value;

export function about(c,{username,timeZone},recent) {
  const {text,p} = c;
  const format = new Intl.DateTimeFormat('en-GB',{timeZone,year:'numeric',month:'short',day:'2-digit',
    hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZoneName:'shortOffset'});
  let body = title(c,'branch','Recent commits') + text(1240,59,'$ git log --all --graph',21,p.muted,'end');
  if (!recent.length) return card(1280,163,'No public commits yet',body+text(38,125,'No public commits yet.',23,p.muted));
  let lines = '', nodes = '';
  const alt = [];
  recent.forEach(({sha,repo,branch,message,date},i)=>{
    const y=115+i*82, d=.12+i*.23;
    const stamp = format.format(new Date(date)).replace(',','');
    const project = repo.toLowerCase().startsWith(username.toLowerCase()+'/') ? repo.split('/')[1] : repo;
    const label = shorten(project+(branch?' / '+branch:''),51);
    if (i) lines += motion(rect(50,y-82,4,82,p.cells[2]),d-.19,'draw');
    const node = i ? square(43,y-9,18,p.cells[2],3) : square(40,y-12,24,p.amber,5)+square(47,y-5,10,p.bg,2);
    nodes += motion(node,d) + motion(text(86,y+8,sha.slice(0,7),24,i?p.cells[4]:p.amber)+
      text(218,y+8,label,fit(label,692,23))+
      text(1240,y+8,stamp,20,p.muted,'end')+
      text(218,y+40,shorten(message,76),22,p.muted),d,'rise');
    alt.push(`${sha.slice(0,7)} ${label} — ${message} (${stamp})`);
  });
  return card(1280,112+recent.length*82,'Recent public commits — '+alt.join('. '),body+lines+nodes);
}

export function stack(c,{stack}) {
  if (!stack.length || stack.length>16) throw new Error('Choose between 1 and 16 stack tools.');
  const {text,p} = c;
  const columns=Math.min(stack.length,8);
  const step=Math.min(203,Math.floor(1218/columns)), tile=step-14;
  const body = title(c,'stack','Tech stack')+trail(1063,40,p)+stack.map((name,i)=>{
    const row=Math.floor(i/columns), count=Math.min(columns,stack.length-row*columns);
    const x=(1280-count*step+14)/2+(i%columns)*step, y=94+row*step;
    const iconSize=Math.round(tile*.39);
    return motion(rect(x,y,tile,tile,p.surface,16,` stroke="${p.border}" stroke-width="1.5"`) +
      logo(name,x+(tile-iconSize)/2,y+Math.round(tile*.17),iconSize,p.ink) +
      text(x+tile/2,y+Math.round(tile*.813),name,fit(name,tile-12,Math.round(tile*.14)),p.ink,'middle'),.08+i*.098,'flip');
  }).join('');
  return card(1280,118+Math.ceil(stack.length/columns)*step,'Tools — '+stack.join(', '),body);
}

export function stats(c,data,sample) {
  const {p,text} = c;
  const values = [['Commits',data.commits],['PRs',data.prs],['Issues',data.issues],['Stars',data.stars],['Repos',data.repos]];
  const maxRaw = Math.max(...values.map(([,v])=>v));
  const max = Math.log1p(maxRaw) || 1;
  let body = title(c,'stats','GitHub stats') + sampleLabel(c,sample);
  values.forEach(([label,value],i)=>{
    const x=91+i*112, rows=Math.ceil(Math.log1p(value)/max*10);
    const isPeak = value>0 && value===maxRaw;
    body += repeat(rows,row=>repeat(4,col=>
      motion(square(x-39+20*col,310-row*20,17,
        isPeak && row===rows-1 ? p.amber : p.cells[row>=rows-1?4:row>=rows*.46?3:2],3),
        .08+i*.12+row*.081+col*.026,'drop')));
    body += motion(text(x,315-rows*20,num(value),fit(num(value),108,27),isPeak?p.amber:p.ink,'middle'),.1+i*.12+rows*.081,'rise')+
      text(x,365,label,21,p.muted,'middle');
  });
  const alt = values.map(([label,v])=>label+' '+num(v)).join(', ');
  return card(630,405,alt+'. Commits, PRs and issues cover the past year. Stars and repos cover public repositories.',body);
}

export function languages(c,data,sample,focus) {
  const {p,text} = c;
  const shares = languageShares(focus ?? data.ownLanguages ?? data.languages);
  const colors = [p.cells[3],p.cells[4],p.cells[2],p.amber,p.muted,p.ink];
  const grid = shares.flatMap(({percent},i)=>Array(percent).fill(colors[i]));
  const rightMeta = focus ? 'Focus estimate' : sample ? 'Sample data' :
    data.languageScope?.startsWith('own ') ? (shares.length ? `Own · ${shares[0].name} ${shares[0].percent}%` : 'Own repos') :
    shares.length ? `Incl. forks · ${shares[0].name} ${shares[0].percent}%` : '';
  let body = title(c,'grid','Languages') + (rightMeta ? text(594,59,rightMeta,17,p.muted,'end') : '');
  body += repeat(100,i=>motion(square(38+i%10*26,110+Math.floor(i/10)*26,22,grid[i]??p.cells[0],4),.05+i*.015));
  if (!shares.length) body+=text(334,241,'No language data',23,p.muted);
  shares.forEach(({name,percent},i)=>{
    const y = 245 + (i-(shares.length-1)/2)*45;
    body+=motion(square(328,y-16,17,colors[i],3)+text(359,y,name,fit(name,169,22))+
      text(594,y,percent+'%',22,p.ink,'end'),.2+i*.16,'rise');
  });
  const label=focus?'Estimated personal language focus':`Repository bytes · ${data.languageScope ?? 'all owned public repos, including forks'}`;
  return card(630,405,label+' — '+(shares.map(s=>s.name+' '+s.percent+'%').join(', ')||'No language data'),body);
}

export function rhythm(c,data,sample,timeZone='Asia/Ho_Chi_Minh') {
  const {p,text} = c;
  const weekdays = weekdayRhythm(data.days);
  const mom = monthlyMomentum(data.days,12);
  const maxWeek = Math.max(...weekdays.map(w=>w.count), 1);
  const maxMonth = Math.max(...mom.months.map(m=>m.count), 1);
  const peakDay = weekdays.reduce((best,w)=>w.count>best.count?w:best,weekdays[0]);
  const summary = sample ? 'Sample data' : `Active ${mom.activeDays}/${mom.totalDays}d · Avg ${mom.avgPerActive}/day`;

  const hours = hourlyActivity(data.commitTimes ?? [],timeZone);
  const maxHour = Math.max(...hours,1);
  const totalHours = hours.reduce((sum,count)=>sum+count,0);
  const peakHour = hours.reduce((best,count,hour)=>count>best.count?{hour,count}:best,{hour:0,count:0});
  const hasHourSample = totalHours > 0;
  const evening = hours.slice(19,24).reduce((sum,n)=>sum+n,0)+hours.slice(0,2).reduce((sum,n)=>sum+n,0);
  const eveningShare = totalHours ? Math.round(evening/totalHours*100) : 0;
  const hourSummary = hasHourSample
    ? `UTC+7 · ${totalHours} commits · peak ${String(peakHour.hour).padStart(2,'0')}:00 · ${eveningShare}% after 19h`
    : 'UTC+7 · hour sample unavailable';
  let body = title(c,'pulse','Coding rhythm') + text(1240,59,summary,19,p.muted,'end');
  body += text(38,104,'BY WEEKDAY',14,p.cells[4]);
  weekdays.forEach(({label,count},i)=>{
    const x = 42 + i*62;
    const rows = count ? Math.max(1,Math.ceil(count/maxWeek*7)) : 0;
    const isPeak = count>0 && count===peakDay.count;
    body += repeat(7,r=>{
      const filled = r < rows;
      const fill = !filled ? p.cells[0] : (isPeak && r===rows-1 ? p.amber : p.cells[Math.min(4,1+Math.floor(r/2))]);
      return motion(rect(x,224-r*16,44,12,fill,3),.04+i*.06+r*.03);
    });
    if (count) body += text(x+22,218-rows*16,String(count),14,isPeak?p.amber:p.muted,'middle');
    body += text(x+22,262,label,15,isPeak?p.amber:p.muted,'middle');
  });

  body += rect(496,96,2,174,p.border);
  body += text(528,104,'12-MONTH MOMENTUM',14,p.cells[4]);
  if (mom.peak.count) body += text(1240,104,`Peak: ${mom.peak.label} (${mom.peak.count})`,14,p.amber,'end');

  const slot = 59.5;
  mom.months.forEach(({key,label,count},i)=>{
    const x = 532 + i*slot;
    const h = count ? Math.max(10,Math.round(count/maxMonth*102)) : 6;
    const isPeak = count>0 && key===mom.peak.key;
    const fill = !count ? p.cells[0] : isPeak ? p.amber : p.cells[Math.min(4,2+Math.floor(count/maxMonth*2.2))];
    body += motion(rect(x,236-h,36,h,fill,6),.1+i*.05,'rise');
    if (count) body += text(x+18,228-h,String(count),13,isPeak?p.amber:p.muted,'middle');
    body += text(x+18,262,label,14,isPeak?p.amber:p.muted,'middle');
  });

  body += rect(38,286,1204,1,p.border)+text(38,316,'COMMIT HOURS · '+hourSummary.toUpperCase(),14,p.cells[4]);
  hours.forEach((count,hour)=>{
    const x=58+hour*49;
    const isPeak = count>0 && count===maxHour;
    const height=count?Math.max(4,Math.round(count/maxHour*44)):2;
    body+=motion(rect(x,394-height,29,height,isPeak?p.amber:count?p.cells[3]:p.cells[0],4,` data-hour="${hour}"`),.08+hour*.018,'rise')+
      (isPeak?text(x+14.5,386-height,String(count),12,p.amber,'middle'):'')+
      text(x+14.5,418,String(hour).padStart(2,'0'),12,isPeak?p.amber:p.muted,'middle');
  });

  const alt = `Coding rhythm — ${summary}. Peak weekday: ${peakDay.label} (${peakDay.count}). Peak month: ${mom.peak.label} (${mom.peak.count}). Commit hour chart uses ${totalHours} public commits in ${timeZone}; peak hour ${String(peakHour.hour).padStart(2,'0')}:00 with ${peakHour.count} (${eveningShare}% between 19:00 and 01:59).`;
  return card(1280,440,alt,body);
}

export function spotlight(c,data,sample,username='') {
  const {p,text}=c;
  const owner=username?username.toLowerCase()+'/':'';
  const pulls=data.pulls ?? [];
  const insight=pullRequestInsights(pulls,data.pullCount ?? pulls.length);
  const upstreamRepos=insight.repos.filter(repo=>!owner || !repo.toLowerCase().startsWith(owner));
  const sorted=[...pulls].sort((a,b)=>{
    const au=owner && !a.repo.toLowerCase().startsWith(owner)?0:1;
    const bu=owner && !b.repo.toLowerCase().startsWith(owner)?0:1;
    return au-bu || b.updatedAt.localeCompare(a.updatedAt);
  });
  const latest=[];
  const seenTitles=new Set();
  for (const pull of sorted) {
    const key=`${pull.state}:${pull.title.toLowerCase()}`;
    if (seenTitles.has(key)) continue;
    seenTitles.add(key);
    latest.push(pull);
    if (latest.length===4) break;
  }
  const repoHeadline=upstreamRepos.length
    ? upstreamRepos.slice(0,4).join('  ·  ') + (insight.repos.length>upstreamRepos.length ? `  (+${insight.repos.length-upstreamRepos.length} own)` : '')
    : insight.repos.length ? insight.repos.slice(0,4).join('  ·  ') : 'No public pull requests in this snapshot';
  let body=title(c,'branch','Open source & PR spotlight')+
    text(1240,59,sample?'Sample data':`${insight.count} public PRs · ${insight.repos.length} repos`,18,p.muted,'end');
  body+=text(38,101,shorten(repoHeadline,92),16,p.cells[4]);
  if (!latest.length) {
    body+=text(38,148,'No recent open or merged pull requests yet.',18,p.muted);
  }
  latest.forEach((pull,index)=>{
    const y=148+index*46;
    const state=pull.state==='merged'?p.ok:p.amber;
    const repoLabel=shorten(pull.repo,24);
    const titleLabel=shorten(`#${pull.number} ${pull.title}`,62);
    body+=motion(square(40,y-13,9,state,3)+
      text(62,y,repoLabel,fit(repoLabel,238,15),p.cells[4])+
      text(314,y,titleLabel,fit(titleLabel,800,17),p.ink)+
      text(1240,y,pull.state.toUpperCase(),13,state,'end'),.12+index*.08,'rise');
  });
  const alt=`Open source and PR spotlight — ${insight.count} public pull requests across ${insight.repos.join(', ')||'no repositories'}. `+
    latest.map(pull=>`${pull.repo} #${pull.number} ${pull.title} (${pull.state})`).join('. ');
  return card(1280,138+Math.max(1,latest.length)*46,alt,body);
}

const short = date => new Date(date).toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'});
function range(start,end) {
  if (!start || !end) return 'No active days';
  if (start===end) return short(start)+', '+start.slice(0,4);
  const year = start.slice(0,4)===end.slice(0,4)?'':', '+start.slice(0,4);
  return short(start)+year+' – '+short(end)+', '+end.slice(0,4);
}

export function streak(c,data,sample) {
  const {p,text} = c, days = data.days.toSorted((a,b)=>a.date.localeCompare(b.date));
  const {total:sum,current,longest} = streaks(days);
  const total=data.totalContributions ?? sum;
  const first = days[0].date, last = days.at(-1).date;
  const offset = new Date(first).getUTCDay();
  const position=date=>offset+(Date.parse(date)-Date.parse(first))/86400000;
  const weeks = Math.floor(position(last)/7)+1, step = Math.min(15.5,815/weeks);
  let body = title(c,'flame','Contribution streak') + (sample ? sampleLabel(c,true,1280)
    : text(1240,59,'GitHub · Last year',21,p.muted,'end'));
  body+=`<style>@media (prefers-reduced-motion:no-preference){
    .day-flash{animation:day-highlight 12s ease-out calc(var(--d) - var(--phase)) infinite both}
    }@keyframes day-highlight{0%,7%,100%{opacity:0}1.5%,3%{opacity:1}}</style>`;
  const months=[];
  days.forEach(({date,count,level},i)=>{
    const slot=position(date), col = Math.floor(slot/7), row=slot%7;
    const x = 87+Math.round(step*col), y = 160+row*16;
    if (!i || row===0) {
      const month=date.slice(0,7);
      if (months.at(-1)?.month!==month) months.push({month,col,x});
    }
    const block = rect(x,y,13,13,p.cells[level],2.5,` data-date="${date}" data-level="${level}"`);
    body += motion(block,.01*col+.022*row);
    if (count && date>=longest.start && date<=longest.end) {
      const n=(Date.parse(date)-Date.parse(longest.start))/86400000;
      const delay=(.92+1.45*n/longest.count).toFixed(3);
      body+=rect(x,y,13,13,p.amber,2.5,` class="day-flash" opacity="0" style="--d:${delay}s" stroke="${p.ink}" stroke-width="1.25"`);
    }
  });
  months.forEach(({month,x,col},i)=>{
    if ((months[i+1]?.col ?? weeks)-col<2) return;
    const label=new Date(month+'-01').toLocaleString('en-US',{month:'short',timeZone:'UTC'});
    body+=text(x,142,label,16,p.muted);
  });
  for (const [i,day] of [[1,'Mon'],[3,'Wed'],[5,'Fri']]) body+=text(37,172+i*16,day,18,p.muted);
  body+=text(38,319,'Contributions in the last year',18,p.muted)+
    text(669,319,'Less',18,p.muted)+repeat(5,i=>square(727+i*21,305,16,p.cells[i]))+
    text(843,319,'More',18,p.muted);
  body+=rect(926,93,2,255,p.border);
  const details = [
    ['Contributions',num(total),range(first,last),p.cells[4]],
    ['Current streak',current.count+'d',current.count?range(current.start,current.end):'No current streak',p.ok],
    ['Longest streak',longest.count+'d',range(longest.start,longest.end),p.amber],
  ];
  details.forEach(([label,value,dates,accent],i)=>{
    const y = 121+i*94;
    body += motion(text(958,y,label,22)+text(1240,y,value,fit(value,104,28),accent,'end')+
      text(958,y+32,dates,fit(dates,287,18),p.muted),.4+.36*i,'rise');
  });
  return card(1280,387,details.map(([label,v,dates])=>label+' '+v+' ('+dates+')').join('. '),body);
}

export function link(c,{name}) {
  const {p,text} = c;
  const size = fit(name,196,27), x=(300-name.length*size*.6-56)/2;
  return card(300,100,name,motion(logo(name,x,31,38,p.cells[4]),.08,'flip')+
    motion(text(x+56,60,name,size),.21,'rise'));
}

export function linkBanner(c,{name,url}) {
  const {p,text} = c;
  const cmd = `open ${url}`;
  const cmdW = Math.round(cmd.length * 13.4);
  const pill = rect(1008,24,234,56,p.surface,12,` stroke="${p.cells[2]}" stroke-width="1.6"`)+
    logo(name,1040,38,28,p.cells[4])+
    text(1084,60,name,23,p.ink)+
    `<path d="M1198 57l14-14m-11 0h11v11" fill="none" stroke="${p.amber}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const body = motion(text(38,60,'$',24,p.amber)+text(68,60,cmd,22,p.ink)+
    `<rect class="blink" x="${74+cmdW}" y="41" width="11" height="22" rx="2" fill="${p.cells[3]}"/>`,.08,'rise')+
    motion(pill,.22,'rise');
  return card(1280,104,`${name} — ${url}`,body);
}

export function footer(c,config) {
  const {p,text} = c;
  const tagline = config?.vibe?.tagline ?? 'quiet nights, warm light, doing what I enjoy.';
  const bar = repeat(25,i=>motion(square(397+i*19,35,15,i>=21?p.amber:p.cells[2+Math.floor(i/10)],3),.28+i*.045));
  const steam = `<path class="steam" d="M83 102c-2-3 2-5 0-8" fill="none" stroke="${p.amber}" stroke-width="1.6" stroke-linecap="round" style="--sd:0s"/>`+
    `<path class="steam" d="M90 101c-2-3 2-5 0-8" fill="none" stroke="${p.amber}" stroke-width="1.6" stroke-linecap="round" style="--sd:-1.4s"/>`;
  const body = motion(text(39,52,'$',26,p.amber)+text(73,52,'git push origin main',24),.08,'rise')+
    bar +
    motion(text(1211,52,'Everything up-to-date',22,p.ok,'end')+
      `<path d="M1221 44l6 6 12-13" fill="none" stroke="${p.ok}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,1.5,'rise') +
    rect(38,76,1204,1.2,p.border) +
    sprite('moon',38,94,3.2,p) + steam + sprite('coffee',72,97,3.2,p) +
    text(110,111,tagline,17,p.muted) +
    text(1241,111,`${config?.location ?? 'Vietnam'} · UTC+7`,16,p.muted,'end');
  return card(1280,132,`git push origin main — Everything up-to-date. ${tagline}`,body);
}

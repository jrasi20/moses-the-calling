// Generates valid crossword, word-search and maze data -> puzzles.js (window.PUZZLES)
import fs from 'node:fs';

/* ---------------- CROSSWORD (deterministic greedy interlock) ---------------- */
const ENTRIES = [
  ['HARVEST','A big crop gathered at the end'],
  ['SOWER','The farmer who scatters the seed'],
  ['THORNS','Weeds that choked the young plant'],
  ['WHEAT','The good crop that grew tall'],
  ['HEART','The soil really stands for your ___'],
  ['ROCKS','Ground with no room for roots'],
  ['BIRDS','They ate the seed on the path'],
  ['ROOTS','The rocky-ground plant had none'],
  ['SEED','It stands for the word of God'],
  ['PATH','Hard ground the seed could not enter'],
  ['SOIL','The ground the seed falls on'],
  ['WORD','The seed is God’s ___'],
  ['GROW','What good soil helps a seed do'],
  ['GOOD','The best kind of soil'],
];
function buildCrossword(entries){
  const cells = new Map(); // "r,c" -> letter
  const placed = [];
  const key=(r,c)=>r+','+c;
  function canPlace(word,r,c,dir){
    const dr=dir==='D'?1:0, dc=dir==='H'?1:0;
    // cell before start and after end must be empty
    const br=r-dr, bc=c-dc, ar=r+dr*word.length, ac=c+dc*word.length;
    if(cells.has(key(br,bc))||cells.has(key(ar,ac))) return false;
    let crosses=0;
    for(let i=0;i<word.length;i++){
      const rr=r+dr*i, cc=c+dc*i, ch=cells.get(key(rr,cc));
      if(ch){ if(ch!==word[i]) return false; crosses++; }
      else{
        // perpendicular neighbours must be empty (avoid parallel touching)
        if(dir==='H'){ if(cells.has(key(rr-1,cc))||cells.has(key(rr+1,cc))) return false; }
        else{ if(cells.has(key(rr,cc-1))||cells.has(key(rr,cc+1))) return false; }
      }
    }
    return crosses>0;
  }
  function put(word,r,c,dir,clue){
    const dr=dir==='D'?1:0, dc=dir==='H'?1:0;
    for(let i=0;i<word.length;i++) cells.set(key(r+dr*i,c+dc*i),word[i]);
    placed.push({word,r,c,dir,clue});
  }
  // first word horizontal at origin
  put(entries[0][0],0,0,'H',entries[0][1]);
  for(let e=1;e<entries.length;e++){
    const [word,clue]=entries[e]; let done=false;
    for(const p of placed){ if(done)break;
      for(let i=0;i<p.word.length && !done;i++){
        const pr=p.r+(p.dir==='D'?i:0), pc=p.c+(p.dir==='H'?i:0);
        for(let j=0;j<word.length && !done;j++){
          if(word[j]!==p.word[i]) continue;
          const dir=p.dir==='H'?'D':'H';
          const r=dir==='D'?pr-j:pr, c=dir==='H'?pc-j:pc;
          if(canPlace(word,r,c,dir)){ put(word,r,c,dir,clue); done=true; }
        }
      }
    }
  }
  // normalise to 0,0
  let minR=1e9,minC=1e9,maxR=-1e9,maxC=-1e9;
  for(const k of cells.keys()){const[r,c]=k.split(',').map(Number);minR=Math.min(minR,r);minC=Math.min(minC,c);maxR=Math.max(maxR,r);maxC=Math.max(maxC,c);}
  const rows=maxR-minR+1, colsN=maxC-minC+1;
  const grid=Array.from({length:rows},()=>Array(colsN).fill(null));
  for(const[k,v]of cells){const[r,c]=k.split(',').map(Number);grid[r-minR][c-minC]={ch:v,num:0};}
  placed.forEach(p=>{p.r-=minR;p.c-=minC;});
  // numbering
  let n=0; const across=[],down=[];
  for(let r=0;r<rows;r++)for(let c=0;c<colsN;c++){
    const cell=grid[r][c]; if(!cell)continue;
    const startA=(c===0||!grid[r][c-1])&&(c+1<colsN&&grid[r][c+1]);
    const startD=(r===0||!grid[r-1][c])&&(r+1<rows&&grid[r+1][c]);
    if(startA||startD){ cell.num=++n;
      if(startA){const p=placed.find(p=>p.r===r&&p.c===c&&p.dir==='H'); if(p)across.push({n,clue:p.clue,ans:p.word});}
      if(startD){const p=placed.find(p=>p.r===r&&p.c===c&&p.dir==='D'); if(p)down.push({n,clue:p.clue,ans:p.word});}
    }
  }
  return {rows,cols:colsN,grid,across,down,placedCount:placed.length,total:entries.length};
}

/* ---------------- WORD SEARCH ---------------- */
let _s=1234567; const rnd=()=>{_s=(_s*1103515245+12345)&0x7fffffff; return _s/0x7fffffff;};
function buildWordSearch(words,N){
  const g=Array.from({length:N},()=>Array(N).fill(''));
  const dirs=[[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]];
  const place=(w)=>{
    for(let tries=0;tries<400;tries++){
      const d=dirs[(rnd()*dirs.length)|0], r=(rnd()*N)|0, c=(rnd()*N)|0;
      const er=r+d[0]*(w.length-1), ec=c+d[1]*(w.length-1);
      if(er<0||er>=N||ec<0||ec>=N) continue;
      let ok=true;
      for(let i=0;i<w.length;i++){const rr=r+d[0]*i,cc=c+d[1]*i;if(g[rr][cc]&&g[rr][cc]!==w[i]){ok=false;break;}}
      if(!ok) continue;
      for(let i=0;i<w.length;i++){g[r+d[0]*i][c+d[1]*i]=w[i];}
      return true;
    }
    return false;
  };
  const placed=[]; words.sort((a,b)=>b.length-a.length).forEach(w=>{ if(place(w)) placed.push(w); });
  const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for(let r=0;r<N;r++)for(let c=0;c<N;c++) if(!g[r][c]) g[r][c]=A[(rnd()*26)|0];
  return {N,grid:g,words:placed.sort()};
}

/* ---------------- MAZE (recursive backtracker) ---------------- */
function buildMaze(W,H,cell){
  const vis=Array.from({length:H},()=>Array(W).fill(false));
  // walls[r][c] = {N,E,S,W} present
  const wall=Array.from({length:H},()=>Array.from({length:W},()=>({N:true,E:true,S:true,W:true})));
  const stack=[[0,0]]; vis[0][0]=true;
  const nb=[[0,-1,'N','S'],[1,0,'E','W'],[0,1,'S','N'],[-1,0,'W','E']];
  while(stack.length){
    const [c,r]=stack[stack.length-1];
    const opts=nb.map(([dc,dr,a,b])=>[c+dc,r+dr,a,b]).filter(([nc,nr])=>nc>=0&&nc<W&&nr>=0&&nr<H&&!vis[nr][nc]);
    if(!opts.length){stack.pop();continue;}
    const [nc,nr,a,b]=opts[(rnd()*opts.length)|0];
    wall[r][c][a]=false; wall[nr][nc][b]=false; vis[nr][nc]=true; stack.push([nc,nr]);
  }
  // open entrance (top-left N) and exit (bottom-right S)
  wall[0][0].N=false; wall[H-1][W-1].S=false;
  let d='';
  for(let r=0;r<H;r++)for(let c=0;c<W;c++){
    const x=c*cell,y=r*cell,w=wall[r][c];
    if(w.N)d+=`M${x} ${y}H${x+cell}`;
    if(w.W)d+=`M${x} ${y}V${y+cell}`;
    if(c===W-1&&w.E)d+=`M${x+cell} ${y}V${y+cell}`;
    if(r===H-1&&w.S)d+=`M${x} ${y+cell}H${x+cell}`;
  }
  return {W,H,cell,d,vb:`0 0 ${W*cell} ${H*cell}`};
}

/* ---------------- GRASS silhouette (page-bottom decoration) ---------------- */
function grass(W,H,n){ let d='M0 '+H; const step=W/n;
  for(let i=0;i<n;i++){ const x=i*step, tip=(H-(10+rnd()*30)).toFixed(1);
    d+=' L'+(x+step*0.12).toFixed(1)+' '+H+' L'+(x+step*0.5).toFixed(1)+' '+tip+' L'+(x+step*0.88).toFixed(1)+' '+H; }
  return d+' L'+W+' '+H+' Z'; }

const PUZZLES={
  grass: grass(850,58,64),
  crossword: buildCrossword(ENTRIES),
  wordsearch: buildWordSearch(['SOWER','SEED','SOIL','PATH','ROCKS','THORNS','BIRDS','WHEAT','HEART','ROOTS','HARVEST','WORD','GROW','GOOD','SUN','PLANT'],13),
  maze: buildMaze(11,14,20),
};
fs.writeFileSync('puzzles.js','window.PUZZLES='+JSON.stringify(PUZZLES)+';\n');
console.log('crossword placed', PUZZLES.crossword.placedCount+'/'+PUZZLES.crossword.total,
            '| grid', PUZZLES.crossword.rows+'x'+PUZZLES.crossword.cols,
            '| across', PUZZLES.crossword.across.length, 'down', PUZZLES.crossword.down.length);
console.log('wordsearch', PUZZLES.wordsearch.N+'x'+PUZZLES.wordsearch.N, 'words', PUZZLES.wordsearch.words.length);
console.log('maze', PUZZLES.maze.W+'x'+PUZZLES.maze.H);

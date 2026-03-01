const CORE_KEY="coreData";

const defaultCore={
  level:1,
  exp:0,
  cleared:[],
  scores:{}
};

function loadCore(){
  return JSON.parse(localStorage.getItem(CORE_KEY))
    || structuredClone(defaultCore);
}

function saveCore(data){
  localStorage.setItem(CORE_KEY,JSON.stringify(data));
}

function addResult(gameId,score,cleared=false){
  const core=loadCore();

  if(!core.scores[gameId]) core.scores[gameId]=[];
  core.scores[gameId].push({
    score,
    date:new Date().toLocaleString()
  });

  if(cleared && !core.cleared.includes(gameId)){
    core.cleared.push(gameId);
  }

  core.exp+=score;

  while(core.exp>=core.level*100){
    core.exp-=core.level*100;
    core.level++;
  }

  saveCore(core);
}

function isUnlocked(gameNumber){
  if(gameNumber===1) return true;
  const core=loadCore();
  return core.cleared.includes("game0"+(gameNumber-1));
}

function getTopScores(gameId){
  const core=loadCore();
  return (core.scores[gameId]||[])
    .sort((a,b)=>b.score-a.score)
    .slice(0,5);
}
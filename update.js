const audioTracks = {"football": ["audio/football/1.mp3", "audio/football/2.mp3", "audio/football/3.mp3", "audio/football/4.mp3"], "baseball": ["audio/baseball/1.mp3", "audio/baseball/2.mp3", "audio/baseball/3.mp3", "audio/baseball/4.mp3", "audio/baseball/5.mp3"], "basketball": ["audio/basketball/1.mp3", "audio/basketball/2.mp3", "audio/basketball/3.mp3", "audio/basketball/4.mp3", "audio/basketball/5.mp3"], "hockey": ["audio/hockey/1.mp3", "audio/hockey/2.mp3", "audio/hockey/3.mp3", "audio/hockey/4.mp3", "audio/hockey/5.mp3"], "intro": ["audio/intro/1.mp3", "audio/intro/2.mp3", "audio/intro/3.mp3", "audio/intro/4.mp3", "audio/intro/5.mp3"], "results": ["audio/results/1.mp3", "audio/results/2.mp3", "audio/results/3.mp3", "audio/results/4.mp3", "audio/results/5.mp3"], "trivia": ["audio/trivia/1.mp3", "audio/trivia/2.mp3"]};
// Replace supplied questions, retaining the original site layout and quiz engine.
const revised = [
[
['What does MLB stand for?','Major League Basketball','Major League Baseball','Major League Batting','Make Life Better',1],
['What does HR stand for in baseball statistics?','Hits Recorded','Home Runs','High Runs','Hitting Rockets',1],
['What does RBI stand for?','Runs Batted In','Runners Behind Inning','Really Bad Inning','Recorded Batting Index',0],
['What does ERA stand for?','Total home runs','Earned Run Average','Extra Runs Allowed','Ending Run Average',1],
['What is a perfect batting average?','.300','.400','1.000','Whatever the coach says',2],
['How many strikes result in a strikeout?','2','3','4','5',1],
['Who holds the MLB career home run record?','Babe Ruth','Hank Aaron','Barry Bonds','Albert Pujols',2],
['Who holds the MLB record for most career hits?','Pete Rose','Derek Jeter','Ty Cobb','Ichiro Suzuki',0],
['How many outs does a team record when it pitches nine complete innings?','18','20','21','27',3],
['Which player holds the MLB single-season home run record?','Babe Ruth','Mark McGwire','Barry Bonds','Sammy Sosa',2]],
[
['How many players from one team are normally on the ice during play, including the goalie?','5','6','7','As many as can fit',1],
['How many periods are in a regular NHL game?','2','3','4','5',1],
['How long is each regulation period in the NHL?','15 minutes','18 minutes','20 minutes','Until everyone gets tired',2],
['What happens when a player receives a two-minute minor penalty?','They leave the game permanently','Their team plays short-handed','The game ends','They have to buy everyone snacks',1],
['What is icing, in general?','Shooting the puck across the rink past the opponent’s goal line from behind the centre red line without it being touched','Scoring from behind the net','Hitting the goalie','Passing the puck backwards',0],
['What is a power play?','When both teams have six players','When one team has more players because the opponent has a penalty','When a goalie scores','When players suddenly get superpowers',1],
['How many skaters per team normally play in NHL regular-season overtime, excluding the goalie?','2','3','4','5',1],
['What is the duration of a major penalty in the NHL?','Two minutes','Three minutes','Five minutes','Ten minutes',2],
['What is it called when a player scores three goals in one game?','A shutout','A hat trick','A power play','A faceoff',1],
['What generally happens when an offside violation is called?','They receive a penalty shot','The opposing team gets a goal','Play is stopped and a faceoff takes place','They must go sit in the penalty box and think about it',2]],
[
['I am known as King James. I won four NBA championships and played for the Lakers and Cavaliers. Who am I?','Michael Jordan','LeBron James','Kobe Bryant','The King of the Court',1],
['I am famous for wearing number 23 and winning six NBA championships with the Chicago Bulls. Who am I?','Michael Jordan','Shaquille O’Neal','Magic Johnson','Kevin Durant',0],
['I am known for being one of the greatest three-point shooters ever and played for the Golden State Warriors. Who am I?','Luka Doncic','James Harden','Stephen Curry','The guy from your local gym',2],
['I am a Lakers legend who wore number 24 and was known as the Black Mamba. Who am I?','Shaquille O’Neal','Kobe Bryant','LeBron James','Anthony Davis',1],
['I am a Serbian basketball player who won multiple MVP awards with the Denver Nuggets. Who am I?','Nikola Jokic','Giannis Antetokounmpo','Joel Embiid','A random Serbian soccer player',0],
['I am a Greek NBA superstar known as the Greek Freak and won a championship with Milwaukee. Who am I?','Rudy Gobert','Giannis Antetokounmpo','Nikola Jokic','Victor Wembanyama',1],
['I scored 100 points in a single NBA game in 1962. Who am I?','Kareem Abdul-Jabbar','Wilt Chamberlain','Bill Russell','My little brother',1],
['I held the NBA career scoring record before LeBron James and was famous for my skyhook shot. Who am I?','Kareem Abdul-Jabbar','Larry Bird','Tim Duncan','Shaquille O’Neal',0],
['I am a former Boston Celtics player who won 11 NBA championships. Who am I?','Larry Bird','Bill Russell','Paul Pierce','Kevin Garnett',1],
['I won the 2019 NBA championship with the Toronto Raptors and was named Finals MVP. Who am I?','Steve Nash','Andrew Wiggins','Kyle Lowry','Kawhi Leonard',3]],
[
['Which team won Super Bowl LVII in 2023?','Philadelphia Eagles','Kansas City Chiefs','San Francisco 49ers','The Referees',1],
['Which team won Super Bowl LIX in 2025?','Kansas City Chiefs','New England Patriots','Philadelphia Eagles','Dallas Cowboys',2],
['Which team won Super Bowl LVIII in 2024?','San Francisco 49ers','Kansas City Chiefs','Baltimore Ravens','The Fans',1],
['Which team won Super Bowl XLIX in 2015?','Seattle Seahawks','Denver Broncos','New England Patriots','Green Bay Packers',2],
['Which team won Super Bowl XLII in 2008?','New York Giants','New England Patriots','Pittsburgh Steelers','The Team That Scored More',0],
['Which team won Super Bowl XLV in 2011?','Pittsburgh Steelers','Green Bay Packers','New York Giants','Baltimore Ravens',1],
['Which team won the very first Super Bowl in 1967?','Kansas City Chiefs','Dallas Cowboys','Green Bay Packers','The Waterboys',2],
['Which team won Super Bowl XX in 1986?','Chicago Bears','New York Giants','Denver Broncos','San Francisco 49ers',0],
['Which team completed a perfect season by winning Super Bowl VII in 1973?','Pittsburgh Steelers','Dallas Cowboys','Miami Dolphins','Oakland Raiders',2],
['Which team won Super Bowl XXXVI in 2002, earning the franchise its first Super Bowl championship?','St. Louis Rams','New England Patriots','Tampa Bay Buccaneers','Baltimore Ravens',1]]];
revised.forEach((qs,si)=>{sports[si].q=qs;qs.forEach((q,i)=>Object.assign(questions[si*10+i],{text:q[0],options:q.slice(1,5),answer:q[5]}))});
const music=new Audio(), effect=new Audio();let enabled=false, volume=.65, lastSport=-1, musicGroup='', effectTimer;
const pick=a=>a[Math.floor(Math.random()*a.length)];
function playSafe(a){a.play().catch(()=>{});}
function stopEffect(){clearTimeout(effectTimer);effect.pause();effect.currentTime=0;}
function syncVolume(){music.volume=enabled?volume*.38:0;effect.volume=enabled?volume:0;}
function playMusic(group){if(musicGroup===group&&!music.paused)return;music.pause();musicGroup=group;music.src=pick(audioTracks[group]);music.loop=true;syncVolume();if(enabled)playSafe(music);}
function stopMusic(){music.pause();musicGroup='';}
function playEffect(path,ms){stopEffect();effect.src=path;syncVolume();if(enabled){playSafe(effect);effectTimer=setTimeout(()=>{effect.pause();effect.currentTime=0;},ms);}}
const controls=document.createElement('div');controls.style.cssText='position:fixed;right:12px;bottom:12px;z-index:1000;display:flex;align-items:center;gap:8px;background:#101827;color:white;padding:8px 12px;border:1px solid #475569;border-radius:12px;font:14px system-ui;box-shadow:0 4px 20px #0005';
controls.innerHTML='<button type="button" id="audio-toggle" style="color:white;background:#26364a;border:0;padding:8px;border-radius:6px;cursor:pointer">Enable sound</button><label for="audio-volume">Volume</label><input id="audio-volume" aria-label="Audio volume" type="range" min="0" max="100" value="65" style="width:70px">';document.body.append(controls);
const toggle=document.getElementById('audio-toggle');function activate(){enabled=true;toggle.textContent='Mute';syncVolume();if(screen==='home')playMusic('intro');else if(screen==='quiz')playMusic('trivia');}
toggle.addEventListener('click',()=>{if(enabled){enabled=false;music.pause();stopEffect();toggle.textContent='Enable sound';}else activate();});document.getElementById('audio-volume').addEventListener('input',e=>{volume=Number(e.target.value)/100;syncVolume()});
let chosenSound=false;toggle.addEventListener('click',()=>{chosenSound=true});
const originalHome=home, originalStart=start, originalQuiz=quiz, originalResults=results;
home=function(){stopEffect();lastSport=-1;originalHome();if(enabled)playMusic('intro');else stopMusic();};
start=function(){if(!chosenSound){enabled=true;toggle.textContent='Mute';chosenSound=true;}lastSport=-1;playMusic('trivia');originalStart();};
quiz=function(...args){const sport=questions[index].sport;if(sport!==lastSport){lastSport=sport;playEffect(pick(audioTracks[sports[sport].name.toLowerCase()]),3000);}originalQuiz(...args);};
results=function(){const wasQuiz=screen==='quiz';originalResults();stopMusic();if(wasQuiz){const n=tally().total;playEffect(audioTracks.results[n>=36?0:n>=28?1:n>=20?2:n>=10?3:4],8000);}};
// Rebind home link: original listener calls the updated home function.
home();

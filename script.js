// pre_sat_exam.js

const questions = {
  Maths: { Intermediate:[
    {q:"2+3=?", options:["4","5","6","7"], answer:"5"},
    {q:"7-4=?", options:["2","3","4","5"], answer:"3"},
    {q:"Type 5x3=?", input:true, answer:"15"},
    {q:"Square root of 16?", options:["2","3","4","5"], answer:"4"},
    {q:"10+15=?", options:["20","25","30","35"], answer:"25"},
    {q:"3²=?", options:["6","9","12","15"], answer:"9"},
    {q:"12-7=?", options:["4","5","6","7"], answer:"5"},
    {q:"9 ÷ 3=?", options:["2","3","4","5"], answer:"3"},
    {q:"Type 8+7=?", input:true, answer:"15"},
    {q:"5x2=?", options:["10","8","12","6"], answer:"10"}
  ],
  Hard:[
    {q:"Integral of x dx?", options:["x²/2","x","1","0"], answer:"x²/2"},
    {q:"Derivative of sinx?", options:["cosx","-cosx","sinx","-sinx"], answer:"cosx"},
    {q:"Type derivative of x²?", input:true, answer:"2x"},
    {q:"2³=?", options:["6","7","8","9"], answer:"8"},
    {q:"7x6=?", options:["42","36","48","56"], answer:"42"},
    {q:"Square root of 49?", options:["6","7","8","9"], answer:"7"},
    {q:"15-9=?", options:["5","6","7","8"], answer:"6"},
    {q:"Type 3²+4²=?", input:true, answer:"25"},
    {q:"12 ÷ 4=?", options:["2","3","4","6"], answer:"3"},
    {q:"10x2=?", options:["20","18","22","24"], answer:"20"}
  ]},
  "General Knowledge": { Intermediate:[
    {q:"Capital of France?", options:["Paris","London","Berlin","Rome"], answer:"Paris"},
    {q:"H2O is?", options:["Water","Hydrogen","Oxygen","Helium"], answer:"Water"},
    {q:"Largest ocean?", options:["Pacific","Atlantic","Indian","Arctic"], answer:"Pacific"},
    {q:"Type currency of Japan?", input:true, answer:"Yen"},
    {q:"Earth revolves around?", options:["Sun","Moon","Mars","Venus"], answer:"Sun"},
    {q:"Fastest land animal?", options:["Cheetah","Lion","Tiger","Elephant"], answer:"Cheetah"},
    {q:"Tallest mountain?", options:["Everest","K2","Kangchenjunga","Makalu"], answer:"Everest"},
    {q:"Which gas is breathable?", options:["Oxygen","Carbon Dioxide","Nitrogen","Helium"], answer:"Oxygen"},
    {q:"Largest continent?", options:["Asia","Africa","Europe","America"], answer:"Asia"},
    {q:"President of USA in 2021?", options:["Trump","Biden","Obama","Bush"], answer:"Biden"}
  ], Hard:[
    {q:"UN headquarters city?", options:["New York","Geneva","Paris","London"], answer:"New York"},
    {q:"Type founder of Microsoft?", input:true, answer:"Bill Gates"},
    {q:"Biggest planet?", options:["Earth","Jupiter","Mars","Saturn"], answer:"Jupiter"},
    {q:"Atomic number of Oxygen?", options:["8","16","12","10"], answer:"8"},
    {q:"Light speed in km/s?", options:["300000","150000","250000","350000"], answer:"300000"},
    {q:"Chemical formula of CO2?", options:["CO2","O2","C2O","CO"], answer:"CO2"},
    {q:"Type tallest building?", input:true, answer:"Burj Khalifa"},
    {q:"Currency of UK?", options:["Pound","Dollar","Euro","Yen"], answer:"Pound"},
    {q:"Largest desert?", options:["Sahara","Gobi","Kalahari","Arctic"], answer:"Sahara"},
    {q:"Speed of light approx.?", options:["300000","150000","100000","250000"], answer:"300000"}
  ]},
  Aptitude: { Intermediate:[
    {q:"5+7=?", options:["10","12","13","15"], answer:"12"},
    {q:"8-3=?", options:["5","6","7","4"], answer:"5"},
    {q:"12 ÷ 4=?", options:["2","3","4","6"], answer:"3"},
    {q:"Type 3x2=?", input:true, answer:"6"},
    {q:"7 x 6 = ?", options:["42","36","48","56"], answer:"42"},
    {q:"15 - 8 = ?", options:["5","7","8","6"], answer:"7"},
    {q:"9 ÷ 3 = ?", options:["2","3","4","5"], answer:"3"},
    {q:"1 + 1 = ?", options:["1","2","3","4"], answer:"2"},
    {q:"10 x 2 = ?", options:["20","10","30","12"], answer:"20"},
    {q:"Type 5+5=?", input:true, answer:"10"}
  ], Hard:[
    {q:"Square root of 256?", options:["12","14","16","18"], answer:"16"},
    {q:"Factorial of 5?", options:["120","60","24","720"], answer:"120"},
    {q:"Type 7x8=?", input:true, answer:"56"},
    {q:"LCM of 12 and 18?", options:["36","24","54","48"], answer:"36"},
    {q:"GCD of 24 and 36?", options:["6","8","12","24"], answer:"12"},
    {q:"5²+3²=?", options:["34","25","28","35"], answer:"34"},
    {q:"9+8=?", options:["15","16","17","18"], answer:"17"},
    {q:"Type 11-4=?", input:true, answer:"7"},
    {q:"13x2=?", options:["24","25","26","27"], answer:"26"},
    {q:"Square root of 121?", options:["10","11","12","13"], answer:"11"}
  ]}
};

let username='', currentSubject='', currentLevel='';
const loginPage=document.getElementById('loginPanel');
const dashboardPage=document.getElementById('dashboardPanel');
const subjectsContainer=document.getElementById('subjectsContainer');
const quizArea=document.getElementById('quizArea');
const homeArea=document.getElementById('homeArea');
const quizTitle=document.getElementById('quizTitle');
const quizSub=document.getElementById('quizSub');
const quizForm=document.getElementById('quizForm');
const finalArea=document.getElementById('finalArea');
const finalScore=document.getElementById('finalScore');

document.getElementById('startBtn').addEventListener('click',()=>{
  username=document.getElementById('nameInput').value.trim();
  if(!username){alert('Enter name'); return;}
  loginPage.style.display='none';
  dashboardPage.style.display='block';
  document.getElementById('welcomeSmall').innerText=`Welcome, ${username}`;
  renderSubjects();
});

function renderSubjects(){
  subjectsContainer.innerHTML='';
  for(let subj in questions){
    let div=document.createElement('div');
    div.innerHTML=`<h4>${subj}</h4><button onclick="loadTest('${subj}','Intermediate')">Intermediate</button> <button onclick="loadTest('${subj}','Hard')">Hard</button>`;
    subjectsContainer.appendChild(div);
  }
}

function loadTest(subj,level){
  currentSubject=subj; currentLevel=level;
  homeArea.style.display='none';
  dashboardPage.style.display='none';
  quizArea.style.display='block';
  quizTitle.innerText=`${level} ${subj} Test`;
  quizSub.innerText=`${subj} • ${level}`;
  quizForm.innerHTML='';
  questions[subj][level].forEach((q,i)=>{
    let html=`<div class='question'><p>${i+1}. ${q.q}</p>`;
    if(q.input){ html+=`<input type='text' name='q${i}' />`; }
    else { q.options.forEach(opt=>{ html+=`<label><input type='radio' name='q${i}' value='${opt}'> ${opt}</label><br>` }); }
    html+='</div>';
    quizForm.innerHTML+=html;
  });
}

document.getElementById('submitBtn').addEventListener('click',()=>{
  let score=0;
  questions[currentSubject][currentLevel].forEach((q,i)=>{
    const el=document.querySelector(`[name='q${i}']`);
    if(el){
      if(q.input){ if(el.value.trim().toLowerCase()===q.answer.toLowerCase()) score++; }
      else{ if(document.querySelector(`[name='q${i}']:checked`)?.value===q.answer) score++; }
    }
  });
  quizArea.style.display='none';
  finalArea.style.display='block';
  finalScore.innerText=`${score} / 10`;
});

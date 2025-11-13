document.addEventListener("DOMContentLoaded", () => {
  const welcomeSection = document.getElementById("welcomeSection");
  const modeSection = document.getElementById("modeSection");
  const calcContainer = document.getElementById("calcContainer");

  const clickMe = document.getElementById("clickMe");
  const basicModeCard = document.getElementById("basicModeCard");
  const scientificModeCard = document.getElementById("scientificModeCard");
  const switchMode = document.getElementById("switchMode");

  const basicCalc = document.getElementById("basicCalc");
  const sciCalc = document.getElementById("sciCalc");

  const basicScreen = document.getElementById("basicScreen");
  const sciScreen = document.getElementById("sciScreen");
  const historyList = document.getElementById("history");
  const clearHistoryBtn = document.getElementById("clearHistory");
  const activeModeLabel = document.getElementById("activeMode");

  let activeMode = "basic";

  // --- UI Navigation ---
  
  function showSection(section) {
    
    [welcomeSection, modeSection, calcContainer].forEach(s => {
        s.classList.remove('active');
    });
    
    section.classList.add('active');
  }

  
  showSection(welcomeSection);

  
  clickMe.addEventListener("click", () => {
    alert("You just entered Prakrati’s CΛLC World ");
    showSection(modeSection); 
  });

  basicModeCard.addEventListener("click", () => {
    alert("Basic Calculator Mode Selected!");
    activeMode = "basic"; 
    showSection(calcContainer); 
    activateCalculator("basic"); 
  });

  scientificModeCard.addEventListener("click", () => {
    alert("Scientific Calculator Mode Selected!");
    activeMode = "scientific"; 
    showSection(calcContainer);
    activateCalculator("scientific"); 
  });

  switchMode.addEventListener("click", () => {
    if (activeMode === "basic") {
        activateCalculator("scientific");
    } else {
        activateCalculator("basic");
    }
  });

  
  function activateCalculator(mode) {
    activeMode = mode;
    if(mode === "basic"){
      basicCalc.style.display = "flex"; 
      sciCalc.style.display = "none";
      activeModeLabel.textContent = "Basic";
    } else {
      sciCalc.style.display = "flex"; 
      basicCalc.style.display = "none";
      activeModeLabel.textContent = "Scientific";
    }
    
    basicScreen.textContent = "0";
    sciScreen.textContent = "0";
  }


  // --- Calculator Logic (Common Functions) ---

  function handleInput(screen, val){
    if(screen.textContent==="0" || screen.textContent==="Error") {
        screen.textContent = val;
    } 
    else if ('÷×−+%'.includes(val) && '÷×−+%'.includes(screen.textContent.slice(-1))) {
        screen.textContent = screen.textContent.slice(0, -1) + val;
    }
    else {
        screen.textContent += val;
    }
  }

  function handleClear(screen){ screen.textContent="0"; }
  
  function handleDelete(screen){ 
    screen.textContent = screen.textContent.slice(0,-1);
    if (screen.textContent === "") screen.textContent = "0";
  }
  
  function handleEqual(screen){
    try{
      let expr = screen.textContent
                   .replace(/÷/g,"/")
                   .replace(/×/g,"*")
                   .replace(/−/g,"-"); 
      
      let res = eval(expr);
      res = Math.round(res * 100000000) / 100000000; 

      historyList.innerHTML += `<li>${screen.textContent} = ${res}</li>`;
      screen.textContent=res.toString();
    }catch(e){ 
        console.error("Evaluation Error:", e);
        screen.textContent="Error"; 
    }
  }

  

  // Basic Calc
  document.querySelectorAll("#basicCalc .key, #basicCalc .op").forEach(btn => 
    btn.addEventListener("click", ()=>handleInput(basicScreen, btn.textContent))
  );
  document.getElementById("clearBtn").addEventListener("click", ()=>handleClear(basicScreen));
  document.getElementById("deleteBtn").addEventListener("click", ()=>handleDelete(basicScreen));
  document.getElementById("equalsBtn").addEventListener("click", ()=>handleEqual(basicScreen));

  // Scientific Calc
  document.querySelectorAll("#sciCalc .key, #sciCalc .op").forEach(btn => 
    btn.addEventListener("click", ()=>handleInput(sciScreen, btn.textContent))
  );
  document.getElementById("clearBtnSci").addEventListener("click", ()=>handleClear(sciScreen));
  document.getElementById("deleteBtnSci").addEventListener("click", ()=>handleDelete(sciScreen));
  document.getElementById("equalsBtnSci").addEventListener("click", ()=>handleEqual(sciScreen));

  // Scientific functions
  document.querySelectorAll("#sciCalc .sci-fn").forEach(btn => {
    btn.addEventListener("click", () => {
      let fn = btn.dataset.fn;
      let x = parseFloat(sciScreen.textContent.trim()) || 0;
      let res;
      
      try {
        switch(fn){
          case "sin": res = Math.sin(x * Math.PI / 180); break;
          case "cos": res = Math.cos(x * Math.PI / 180); break;
          case "tan": res = Math.tan(x * Math.PI / 180); break;
          case "sqrt": res = Math.sqrt(x); break;
          case "pow": res = Math.pow(x,2); break;
          case "pi": 
            res = Math.PI; 
            if(sciScreen.textContent === '0' || sciScreen.textContent === 'Error') {
                sciScreen.textContent = res.toString(); return;
            } else { sciScreen.textContent += res; return; }
          case "e": 
            res = Math.E; 
            if(sciScreen.textContent === '0' || sciScreen.textContent === 'Error') {
                sciScreen.textContent = res.toString(); return;
            } else { sciScreen.textContent += res; return; }
          default: res = "Error";
        }
        
        res = Math.round(res * 100000000) / 100000000;
        sciScreen.textContent = res.toString();
        historyList.innerHTML += `<li>${fn}(${x}) = ${res}</li>`;
      } catch (e) {
          sciScreen.textContent = "Error";
      }
    });
  });


  clearHistoryBtn.addEventListener("click", () => historyList.innerHTML = "");

});
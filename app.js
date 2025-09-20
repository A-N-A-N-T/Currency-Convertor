const base_url = "https://v6.exchangerate-api.com/v6/981a43a1a357af3b9e5e4c42/latest";
const dropdowns = document.querySelectorAll(".card-from-to select"); // here we get all the select tag from the div ==> .card-from-to
const btn = document.getElementById("submit-button");
const fromcurr = document.getElementById("from-select-box");
const tocurr = document.getElementById("to-select-box");
const msg = document.getElementById("exchange-rate");
// lets create a loop for putting all the country code into the dropdowns.....

for(let i of dropdowns){
    for(let j in countryList){   // yah se hume phla country code mil jayga joki codes.js ki list me pda hai...
        let newoption = document.createElement("option");  // yah se ak new option element ba gya hai jiska tag name option hai...
        newoption.innerHTML = j;   // ab us option tag me kuch html dal dia
        newoption.value = j;   // and ussi option tag ka ak attribute joki value hai usme bhi same country code dal dia....
        if(i.name === 'from' && j === 'USD'){
            newoption.selected = "selected";
        }
        else if(i.name === 'to' && j === 'INR'){
            newoption.selected = "selected";
        }
        i.append(newoption);
    }
    i.addEventListener("change",(evt) => {
      updateFlag(evt.target);
    })
}

const updateFlag = (element) => {                        // Now i will continue tommorow with the code for changing country image with the country code......and previous code is only for the appending country code into dropdown box from an object
    let val = element.value;          
    let currCountry = countryList[val];
    let newSrc = `https://flagsapi.com/${currCountry}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

// here we do the actual conversion by  button eventlistener....

async function updateRate(){
    let amount = document.getElementById("card-input-box").value;
    if(amount < 1 || amount === ""){
        msg.innerHTML = "Please Enter Input More than 0!";        
    }
    else{
        const url = `${base_url}/${fromcurr.value}`;  // this gives the json format response
        let response = await fetch(url);
        let data = await response.json();
        let rate = data.conversion_rates[`${tocurr.value}`];
        let finalAmt = rate*amount;
        if(isNaN(finalAmt)){
            msg.innerHTML = "Please Enter Valid Input";
        }
        else{
            msg.innerHTML = `${amount}${fromcurr.value} = ${finalAmt}${tocurr.value}`;
        }
    }
    
    // console.log(fromcurr.value);
    // console.log(tocurr.value);


    
}

btn.addEventListener("click",(evt) => {
    evt.preventDefault();  // this is used for the stoping of default refresh behaviour of the form after click on the submit button
    updateRate();
})


















const e1=document.getElementById("btn");
const e2=document.getElementById("bmi-result");
const wc=document.getElementById("weight-condition");

function calculateBMI(){
    const ht=document.getElementById("height").value/100;
    const wt=document.getElementById("weight").value;
    const bmi=wt/(ht*ht);
    //console.log(bmi);
    e2.value=bmi;
    if(bmi<=18.5){
        wc.innerText="Underweight ";
    }else if(bmi>18.5 && bmi<=24.9){
        wc.innerText="Healthy ";
    }else if(bmi>24.9 && bmi<=29.9){
        wc.innerText="Overweight ";
    }else if(bmi>30){
        wc.innerText="Obese ";
    }
}

e1.addEventListener("click",calculateBMI);
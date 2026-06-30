//Write a program that takes input of someone's basic salary and benefits, adds them to find the gross salary then uses  the gross salary to find the NHIF. 
//To find the Kenya NHIF Rate 

function find_nhif_rate(b_salary,benefits){
    let g_salary = (b_salary+benefits);
      console.log(g_salary);
      let above_100000 = 1700
        
    if(g_salary>= 100000){
        console.log( above_100000)
    }else if(g_salary >= 90000){
       console.log( 1600) 
    }else if(g_salary >= 80000){
       console.log( 1500) 
    }else if(g_salary >= 70000){
       console.log( 1400) 
    }else if(g_salary >= 60000){
       console.log( 1300) 
    }else if(g_salary >= 50000){
       console.log(1200) 
    }else if(g_salary >= 45000){
       console.log(1100) 
    }else if(g_salary >= 40000){
       console.log( 1000) 
    }else if(g_salary >= 35000){
       console.log(950) 
    }else if(g_salary >= 30000){
       console.log( 900) 
    }else if(g_salary >= 25000){
       console.log( 850) 
    }else if(g_salary >= 20000){
       console.log(750) 
    }else if(g_salary >= 15000){
       console.log( 600) 
    }else if(g_salary >= 12000){
       console.log( 500) 
    }else if(g_salary >= 8000){
       console.log(400) 
    }else if(g_salary >= 6000){
       console.log(300) 
    }else if(g_salary >= 5999){
       console.log( 150) 
    }

}
let b_salary = Number(prompt("Enter your salary:"));

let benefits = Number(prompt("Enter your benefits:"))

find_nhif_rate(b_salary,benefits)

function find_nssf(){
     let g_salary = (b_salary+benefits);
    let nssf = (0.06 * g_salary);
      console.log(g_salary);
      if(g_salary>= 18000){
        console.log("nssf is: " +nssf)
      }else{
        console.log("find a better job or work harder")
      }
}


find_nssf()

function find_nhdf(){
     let g_salary = (b_salary+benefits);
    let nhdf = (0.015 * g_salary);
    {console.log("nhdf is :" +nhdf)}
 }
 
find_nhdf()


function find_taxable_income(){
     let g_salary = (b_salary+benefits);
     let nssf = (0.06 * g_salary);
     let nhdf = (0.015 * g_salary);
    let taxable_income = ((g_salary)- (nssf+nhdf+find_nhif_rate()));
    {
      console.log("taxable income is:" + taxable_income)
    }
 }
 
find_taxable_income()

function find_paye(){
    let g_salary = (b_salary+benefits);
    let taxable_income = ((g_salary)- (nssf+nhdf+find_nhif_rate()));
    let paye = (taxable_income-1408);
    {
      console.log("paye is :" + paye)
    }
}

find_paye()


function find_net_salary(){
   let g_salary = (b_salary+benefits);
    let taxable_income = ((g_salary)- (nssf+nhdf+find_nhif_rate()));
    let paye = (taxable_income-1408);
    let net_salary = ((g_salary)-(nssf+nhdf+find_nhif_rate()+paye));
    {
      console.log(net_salary)
    }
}
find_net_salary()
// =========================step 1 Hello World Using alert()
alert("Hello World");

// ========================== step 2 Hello World Using console.log();
console.log("Hello World");

// =========================== step 3 Create varibles
// Using Var
 var studentName = "Ibad Ullah";

//  Using let 
let coursesName = "web development";

// Using const
const instituteName = "Saylani Mass IT Training"

// Batch Number 
let BatchNumber = "batch 2";

// ===============================step 4 Dispaly All variable in console 
console.log("Student Name :" , studentName);
console.log("Courses Name :" , coursesName);
console.log("institute Name :" , instituteName);
console.log("Batch Name :" , BatchNumber);
// ================================= step 5 Dispaly information on webpage/
document.getElementById("student").innerHTML 
"<p>Student Name: " = + studentName + "</p>" +
"<p>Student Name: " = + coursesName +  "</p>" +
"<p>Student Name: " = + instituteName +"</p>" +
"<p>Student Name: " = + BatchNumber +  "</p>" +

// ================================step 6 change let varible
BatchNumber = "Batch 2";
console.log("Update Batch Number" ,"batchNumer");

// ================================== step 7 Try to change const variable
try { 
    instituteName = "Another Institute";
} catch (error)
{
    console.error("const Error:" , error.messege);
    
}
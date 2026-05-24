// Work-Flow:
// User fills form
//    ↓
// Clicks submit
//    ↓
// Browser tries to refresh page
//    ↓
// preventDefault() stops refresh
//    ↓
// Check all fields filled?
//    ↓
// Check gender selected?
//    ↓
// Collect all data
//    ↓
// Create table row
//    ↓
// Add row to table
//    ↓
// Reset form


// SELECTING FORM ELEMENTS:
console.log("connected");
const InputFields =  document.querySelectorAll(".field input, .field textarea");

console.log(InputFields);


const Genders = document.querySelectorAll(".radio-group input[name=gender]");

console.log(Genders);

const tablebody = document.querySelector("tbody");

console.log(tablebody);

const StudentForm = document.querySelector(".PForm");

console.log(StudentForm);

const Firstname =  document.getElementById("fname");

const Lastname = document.getElementById("lname");

const Email = document.getElementById("email");

const   Address = document.getElementById("address");

const Pincode = document.getElementById("pincode");

const State = document.getElementById("state");

const Country = document.getElementById("country");

  //INPUT VALIDATION:
   // Checking if any field is empty
 function validateinput(){
     for(let i=0; i<InputFields.length; i++){
      if(InputFields[i].value===""){
       return alert("Please fill all required fields");
      }
       }   
      return true;
     }
  
 
//GETTING GENDER VALUE
 function Validategender(){
   // Looping through radio buttons
    for(let i=0; i<Genders.length; i++){
     if (Genders[i].checked) {
       return true;
     }
    }
    alert("please select the gender")
    return false;
  }

 function getgender(){
  for(let i=0; i<Genders.length; i++){
    if(Genders[i].checked){
     return Genders[i].value;
     
    } }
 }
  //get form data:
  function Formdata(){
    const studentdata = {
      fname: Firstname.value,
      lname: Lastname.value,
      email: Email.value,
      address: Address.value,
      pincode: Pincode.value,
      gender: getgender(),
      state: State.value,
      country: Country.value

    };

    return studentdata;
  }


  //creating new row:
   function createrow(data){
  const row = document.createElement("tr");

    //appending table data:
    const td1 = document.createElement("td");
       td1.innerText = data.fname;
       row.appendChild(td1);
    
      const td2 = document.createElement("td");
      td2.innerText = data.lname;
      row.appendChild(td2);
   

      const td3 = document.createElement("td");
       td3.innerText = data.email;
       row.appendChild(td3);


       const td4 = document.createElement("td");
       td4.innerText = data.address;
       row.appendChild(td4);



        const td5 = document.createElement("td");
        td5.innerText = data.pincode;
        row.appendChild(td5);


        const td6 = document.createElement("td");
        td6.innerText = data.gender;
        row.appendChild(td6);   


        const td7 = document.createElement("td");
        td7.innerText = data.state;
        row.appendChild(td7);


        const td8 = document.createElement("td");
        td8.innerText = data.country;
        row.appendChild(td8);

    return row;
   }
  
   //Submit:

   // Listening for form submit
StudentForm.addEventListener("submit", function (event) {
  // Prevent page refresh
  //stops browser refresh.
  event.preventDefault();

  //"If validation fails stop the program."
  if (!validateinput()) return;

  //"If validation fails stop the program."
  if (!Validategender()) return;

  //store form data:
//Calls function and stores all form values.
  const data = Formdata();

  //add row:
  //"Run the createrow function and give it this data.
  const row = createrow(data);

  // Adding row inside tbody:
  tablebody.appendChild(row);
  //reset form:
  StudentForm.reset();
}); 
   

    
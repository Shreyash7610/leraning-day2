  //create student object 

let student = { 
    name : "Rahul kumar", //student name
    age : 20,             //student age
    cgpa : 7.5,           //student CGPA
    isPass : true         //// whether student passed or not
}

// Use for-in loop to go through each property in the object
for (let key in student){  

    // Print the property name (key) and its value
    console.log( "key=",key, "value=", student[key]);
} 
//output
//   key = name value = rahul kumar
//key = age value = 20
//key = cgpa value = 7.5
//key = isPass value = true
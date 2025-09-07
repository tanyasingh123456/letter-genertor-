let heading = document.createElement("h1");
heading.innerText = "AI-Powered Cover Letter Generator";
document.body.appendChild(heading);

let container = document.createElement("div");
container.className = "conatiner";
document.body.appendChild(container);


let form =  document.createElement("form");
form.className = "form";
document.body.appendChild(form);

//name input
let namelabel = document.createElement("label");
namelabel.innerText = "Name :  ";
namelabel.htmlFor = "Name";

let nameInput =  document.createElement("input");
nameInput.type = "text";
nameInput.name = "myname";
nameInput.id = "Name";
nameInput.required = true;

let br1 = document.createElement("br");
let br2 = document.createElement("br");

form.appendChild(namelabel);
form.appendChild(nameInput);
form.appendChild(br1);
form.appendChild(br2);

container.appendChild(form);

// job title input 
let joblabel = document.createElement("label");
joblabel.innerText = "job- title :  ";
joblabel.htmlFor = "job-title";

let jobInput =  document.createElement("input");
jobInput.type = "text";
jobInput.name = "myjob-title";
jobInput.id = "job-title";
jobInput.required = true;

let br5 = document.createElement("br");
let br6 = document.createElement("br");

form.appendChild(joblabel);
form.appendChild(jobInput);
form.appendChild(br5);
form.appendChild(br6);

container.appendChild(form);
//company name 


let companylabel = document.createElement("label");
companylabel.innerText = "Company-Name :  ";
companylabel.htmlFor = "company-name";

let companyInput = document.createElement("input");
companyInput.type = "text";
companyInput.name = "mycompany-name"; 
companyInput.id = "company-name";
companyInput.required = true; 

let br7 = document.createElement("br");
let br8 = document.createElement("br");

form.appendChild(companylabel);
form.appendChild(companyInput);
form.appendChild(br7);
form.appendChild(br8);
container.appendChild(form);


// Skills:

let skilllabel = document.createElement("label");
skilllabel.innerText = "Skills :  ";
skilllabel.htmlFor = "skills";

let skillInput =  document.createElement("input");
skillInput.type = "text";
skillInput.name = "mySkills";
skillInput.id = "skills";
skillInput.required = true;

let br9 = document.createElement("br");
let br10 = document.createElement("br");

form.appendChild(skilllabel);
form.appendChild(skillInput);
form.appendChild(br9);
form.appendChild(br10);

container.appendChild(form);

//experience 
let experienceLable = document.createElement("label");
experienceLable.innerText = "Experience :  ";
experienceLable.htmlFor = "Experience";

let experienceInput =  document.createElement("input");
experienceInput.type = "text";
experienceInput.name = "myexperience";
experienceInput.id = "Experience";
experienceInput.required = true;

let br11 = document.createElement("br");
let br12 = document.createElement("br");

form.appendChild(experienceLable);
form.appendChild(experienceInput);
form.appendChild(br11);
form.appendChild(br12);

container.appendChild(form);

let button = document.createElement("button");
button.innerText = "Genertor letter";
button.id = "btn";
form.appendChild(button);
container.appendChild(form);

let p = document.createElement("p");
p.id = "letter";
form.appendChild(p);
container.appendChild(form);

document.getElementById("btn").addEventListener("click", (event) => {
    event.preventDefault();

    let name = document.getElementById("Name").value;
    let jobTitle = document.getElementById("job-title").value;
    let companyName = document.getElementById("company-name").value;
    let skills = document.getElementById("skills").value;
    let experience = document.getElementById("Experience").value;
    let p = document.getElementById("letter");


    if (name === "" || jobTitle === "" || companyName === "" || skills === "" || experience === "") {
        alert("Please fill in all fields before generating the letter.");
        return;
    }

    // Store data in localStorage
  
    let formData = {name,jobTitle,companyName,skills,experience};
    localStorage.setItem("coverLetter",JSON.stringify(formData));

    console.log("Stored data:", localStorage.getItem("coverLetterData"));

    // Retrieve data from localStorage
    let savedData = JSON.parse(localStorage.getItem("coverLetterData"));
    
    if (!savedData) {
        console.error("Failed to retrieve data from localStorage.");
        return;
    }

    // Generate and display the letter
    p.innerHTML = `
        <strong>Application for ${savedData.jobTitle} Position</strong><br><br>
        Dear Hiring Manager,<br><br>
        I am excited to apply for the <strong>${savedData.jobTitle}</strong> position at <strong>${savedData.companyName}</strong>.<br>
        With a strong background in <strong>${savedData.skills}</strong> and <strong>${savedData.experience}</strong> years of experience,<br>
        I believe my skills align perfectly with the role.<br><br>
        I welcome the opportunity to discuss how my skills align with your needs.<br>
        Please find my resume attached for your review.<br><br>
        Thank you for your time and consideration.<br><br>
        <strong>Best regards,</strong><br>
        <strong>${savedData.name}</strong>
    `;
    console.log("Letter updated successfully!");
});

/* Theme Toggle */
document.getElementById("toggle-gradient").addEventListener("click", () => {
    document.body.className = "gradient-mode";
});

document.getElementById("toggle-neon").addEventListener("click", () => {
    document.body.className = "neon-mode";
});


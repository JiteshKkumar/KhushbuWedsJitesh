
// SonarQube Test Defects

function testSonarIssues() {

  // Code Smell: unused variables
  const userName = "admin";
  const userEmail = "admin@test.com";


  // Bug: possible infinite loop
  let count = 0;

  while (count < 10) {
    console.log("Processing user");
  }


  // Vulnerability: Hard-coded password
  const password = "Admin@12345";

  console.log(password);


  // Code Smell: duplicate console statements
  console.log("User Name:", userName);
  console.log("User Email:", userEmail);
  console.log("User Name:", userName);
  console.log("User Email:", userEmail);

}


export default testSonarIssues;
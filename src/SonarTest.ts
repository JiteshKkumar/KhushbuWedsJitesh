export function testSonarIssues() {

    // Vulnerability: Hardcoded password
    const password = "Admin@12345";


    // Bug: Always true condition
    if (password === "Admin@12345") {
        console.log("Login successful");
    }


    // Code Smell: Empty catch block
    try {

        JSON.parse("invalid json");

    } catch (error) {

    }


    // Code Smell: Duplicate string usage
    console.log("User Information");
    console.log("User Information");
    console.log("User Information");


    return password;

}
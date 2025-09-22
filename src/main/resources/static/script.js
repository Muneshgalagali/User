// REGISTER
document.getElementById("registerForm")?.addEventListener("submit", async function(e) {
    e.preventDefault();  // prevent page refresh
    const fname = document.getElementById("regFname").value;
    const lname = document.getElementById("regLname").value;
    const pno = parseInt(document.getElementById("regPno").value);
    const username = document.getElementById("regUsername").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    try {
        let response = await fetch("http://localhost:8080/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({fname,lname,pno,username,email,password})
        });

        if(response.ok) {
            document.getElementById("registerMessage").style.color = "green";
            document.getElementById("registerMessage").innerText = await response.text();
        } else {
            document.getElementById("registerMessage").style.color = "red";
            document.getElementById("registerMessage").innerText = await response.text();
        }
    } catch(err) {
        document.getElementById("registerMessage").innerText = "Error connecting to server";
    }
});

// LOGIN
document.getElementById("loginForm")?.addEventListener("submit", async function(e) {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {
        let response = await fetch("http://localhost:8080/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({username,password})
        });

        if(response.ok) {
            document.getElementById("loginMessage").style.color = "green";
            document.getElementById("loginMessage").innerText = await response.text();
        } else {
            document.getElementById("loginMessage").style.color = "red";
            document.getElementById("loginMessage").innerText = await response.text();
        }
    } catch(err) {
        document.getElementById("loginMessage").innerText = "Error connecting to server";
    }
});

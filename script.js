 // ...existing code...
const myBtn = document.getElementById("myBtn");
if (myBtn) {
  myBtn.addEventListener("click", (e) => {
    // Option A — open default mail client
    // Replace with your email and optional subject/body
    window.location.href = "mailto:macaulayolalekan977@gmail.com?subject=Contact%20from%20site";

    // Option B — copy email to clipboard (uncomment to use)
    // navigator.clipboard.writeText("you@example.com")
    //   .then(() => alert("Email copied to clipboard"))
    //   .catch(() => alert("Copy failed"));

    // Option C — navigate to contact page and pass email as query (uncomment to use)
    // window.location.href = "contact.html?email=you@example.com";
  });
}
// ...existing code...
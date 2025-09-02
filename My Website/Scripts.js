// Dropdown toggle for smaller screens
document.addEventListener("DOMContentLoaded", function () {
    const dropdownToggles = document.querySelectorAll(".nav-item h2");

    dropdownToggles.forEach((toggle) => {
        toggle.addEventListener("click", function () {
            const dropdown = this.nextElementSibling;

            // Close others
            document.querySelectorAll(".dropdown").forEach((dd) => {
                if (dd !== dropdown) {
                    dd.style.display = "none";
                }
            });

            // Toggle current
            if (dropdown.style.display === "block") {
                dropdown.style.display = "none";
            } else {
                dropdown.style.display = "block";
            }
        });
    });

    // Optional: Close dropdown if clicked outside
    document.addEventListener("click", function (e) {
        if (!e.target.closest(".nav-item")) {
            document.querySelectorAll(".dropdown").forEach((dd) => {dd.style.display = "none";
            });
        }
    });
});

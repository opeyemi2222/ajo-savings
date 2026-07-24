// =========================================
// SHARED USER + PAYMENT DATA
// =========================================

function getStoredUser() {
    try { return JSON.parse(localStorage.getItem("user")) || {}; } catch (e) { return {}; }
}

function getInitials(name) {
    const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "AO";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatUserDate(value) {
    if (!value) return "Not selected";
    return new Date(value + "T00:00:00").toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" });
}

function loadDashboardUser() {
    const user = getStoredUser();
    const name = user.name || user.fullName || "Akin John Ojo";
    const initials = getInitials(name);
    document.querySelectorAll(".user-avatar, .mobile-user-avatar").forEach(el => el.textContent = initials);
    const profileName = document.querySelector(".user-profile strong");
    if (profileName) profileName.textContent = name;
}

function loadScheduledPayments() {
    const tbody = document.getElementById("schedulePaymentsTableBody");
    if (!tbody) return;
    let payments = [];
    try { payments = JSON.parse(localStorage.getItem("scheduledPayments")) || []; } catch (e) {}
    tbody.innerHTML = "";
    if (!payments.length) {
        tbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-4">No scheduled payments yet.</td></tr>';
        return;
    }
    payments.forEach(payment => {
        const tr = document.createElement("tr");
        const status = payment.status || "Upcoming";
        tr.innerHTML = `<td>${payment.payment || "Scheduled Contribution"}</td><td>₦${Number(payment.amount || 0).toLocaleString("en-NG")}</td><td>${formatUserDate(payment.date)}</td><td><span class="status ${status.toLowerCase()}">${status}</span></td>`;
        tbody.appendChild(tr);
    });
}

document.addEventListener("DOMContentLoaded", function () {

    loadDashboardUser();
    loadScheduledPayments();

    const sidebar =
        document.getElementById("dashboardSidebar");

    const menuButton =
        document.getElementById("dashboardMenuBtn");

    const overlay =
        document.getElementById("sidebarOverlay");


    // =====================================
    // OPEN SIDEBAR
    // =====================================

    menuButton.addEventListener("click", function () {

        sidebar.classList.add("show");

        overlay.classList.add("show");

    });


    // =====================================
    // CLOSE SIDEBAR
    // =====================================

    overlay.addEventListener("click", function () {

        sidebar.classList.remove("show");

        overlay.classList.remove("show");

    });


    // =====================================
    // CLOSE SIDEBAR AFTER TAB CLICK
    // =====================================

    const navLinks =
        document.querySelectorAll(
            ".dashboard-tabs .nav-link"
        );


    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (window.innerWidth <= 991) {

                sidebar.classList.remove("show");

                overlay.classList.remove("show");

            }

        });

    });


});

function openTab(tabId) {

    const tabButton =
        document.querySelector(
            `[data-bs-target="#${tabId}"]`
        );

    if (tabButton) {

        const tab =
            new bootstrap.Tab(tabButton);

        tab.show();

    }

}

// =========================================
// TABLE SEARCH FUNCTION
// =========================================

function setupTableSearch(searchInputId, tableId) {

    const searchInput = document.getElementById(searchInputId);
    const table = document.getElementById(tableId);

    if (!searchInput || !table) {
        return;
    }

    const tbody = table.querySelector("tbody");

    searchInput.addEventListener("input", function () {

        const searchValue = this.value
            .toLowerCase()
            .trim();

        const rows = tbody.querySelectorAll("tr");

        let visibleRows = 0;

        rows.forEach(function (row) {

            const rowText = row.textContent
                .toLowerCase();

            if (rowText.includes(searchValue)) {

                row.style.display = "";

                visibleRows++;

            } else {

                row.style.display = "none";

            }

        });


        // Remove previous "No results" message

        const existingMessage =
            tbody.querySelector(".no-search-results");

        if (existingMessage) {

            existingMessage.remove();

        }


        // Show message if no results

        if (visibleRows === 0) {

            const noResultRow =
                document.createElement("tr");

            noResultRow.className =
                "no-search-results";

            noResultRow.innerHTML = `

                <td colspan="4"
                    class="text-center py-4">

                    <i class="bi bi-search fs-4 d-block mb-2"></i>

                    No matching records found.

                </td>

            `;

            tbody.appendChild(noResultRow);

        }

    });

}


// =========================================
// CONTRIBUTIONS SEARCH
// =========================================

setupTableSearch(
    "contributionSearch",
    "contributionTable"
);


// =========================================
// PAYMENTS SEARCH
// =========================================

setupTableSearch(
    "paymentSearch",
    "paymentTable"
);

document.addEventListener("DOMContentLoaded", function () {

    // Get registered user from localStorage
    const storedUser = localStorage.getItem("user");

    // If no user is registered/logged in
    if (!storedUser) {
        return;
    }

    // Convert JSON string back to object
    const user = JSON.parse(storedUser);

    // Get user name
    const fullName = user.name || "User";

    // Split name into individual names
    const nameParts = fullName.trim().split(/\s+/);

    // Get first name
    const firstName = nameParts[0] || "";

    // Get last name
    const lastName = nameParts.length > 1
        ? nameParts[nameParts.length - 1]
        : "";

    // Generate initials
    const initials =
        firstName.charAt(0).toUpperCase() +
        lastName.charAt(0).toUpperCase();


    // =====================================
    // UPDATE DASHBOARD NAME
    // =====================================

    const dashboardUserName =
        document.getElementById("dashboardUserName");

    if (dashboardUserName) {

        dashboardUserName.textContent = fullName;

    }


    // =====================================
    // UPDATE WELCOME MESSAGE
    // =====================================

    const welcomeMessage =
        document.getElementById("welcomeMessage");

    if (welcomeMessage) {

        welcomeMessage.textContent =
            `Welcome back, ${firstName}! Here's an overview of your savings.`;

    }


    // =====================================
    // UPDATE DASHBOARD AVATAR
    // =====================================

    const dashboardUserAvatar =
        document.getElementById("dashboardUserAvatar");

    if (dashboardUserAvatar) {

        // If user uploaded profile image
        if (user.image) {

            dashboardUserAvatar.innerHTML = `
                <img 
                    src="${user.image}" 
                    alt="${fullName}"
                >
            `;

            dashboardUserAvatar.classList.add("has-image");

        } else {

            // Otherwise show initials
            dashboardUserAvatar.textContent = initials;

        }

    }


    // =====================================
    // UPDATE MOBILE AVATAR
    // =====================================

    const mobileUserAvatar =
        document.getElementById("mobileUserAvatar");

    if (mobileUserAvatar) {

        if (user.image) {

            mobileUserAvatar.innerHTML = `
                <img 
                    src="${user.image}" 
                    alt="${fullName}"
                >
            `;

            mobileUserAvatar.classList.add("has-image");

        } else {

            mobileUserAvatar.textContent = initials;

        }

    }

});

// =================================
// LOAD SCHEDULED PAYMENTS
// =================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const paymentTableBody =
            document.getElementById(
                "paymentScheduleTableBody"
            );


        // Stop if table does not exist

        if (!paymentTableBody) {

            return;

        }


        // Get scheduled payments

        const scheduledPayments =
            JSON.parse(
                localStorage.getItem(
                    "scheduledPayments"
                )
            ) || [];


        // Add payments to table

        scheduledPayments.forEach(
            function (payment) {

                const row =
                    document.createElement("tr");


                row.innerHTML = `

                    <td>
                        ${payment.payment}
                    </td>

                    <td>
                        ₦${Number(
                            payment.amount
                        ).toLocaleString("en-NG")}
                    </td>

                    <td>
                        ${formatScheduleDate(
                            payment.date
                        )}
                    </td>

                    <td>

                        <span class="status pending">
                            ${payment.status}
                        </span>

                    </td>

                `;


                // Add new scheduled payment
                // at the top

                paymentTableBody.prepend(row);

            }
        );


    }
);


// =================================
// FORMAT PAYMENT DATE
// =================================

function formatScheduleDate(dateValue) {

    if (!dateValue) {

        return "Not selected";

    }


    const date =
        new Date(
            dateValue + "T00:00:00"
        );


    return date.toLocaleDateString(
        "en-GB",
        {
            day: "2-digit",
            month: "short",
            year: "numeric"
        }
    );

}

document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // LOAD SCHEDULED PAYMENTS
    // =================================

    loadScheduledPayments();


    function loadScheduledPayments() {

        const tableBody =
            document.getElementById(
                "paymentScheduleTableBody"
            );


        // Stop if table doesn't exist

        if (!tableBody) {
            return;
        }


        // Get saved payments

        const scheduledPayments =
            JSON.parse(
                localStorage.getItem(
                    "scheduledPayments"
                )
            ) || [];


        // Clear existing table

        tableBody.innerHTML = "";


        // =================================
        // NO PAYMENTS
        // =================================

        if (
            scheduledPayments.length === 0
        ) {

            tableBody.innerHTML = `

                <tr>

                    <td
                        colspan="4"
                        class="text-center py-4"
                    >

                        <i class="bi bi-calendar-x fs-3 d-block mb-2">
                        </i>

                        No scheduled payments found.

                    </td>

                </tr>

            `;

            return;

        }


        // =================================
        // CREATE PAYMENT ROWS
        // =================================

        scheduledPayments.forEach(
            function (payment) {


                const row =
                    document.createElement("tr");


                // Format amount

                const formattedAmount =
                    "₦" +
                    Number(
                        payment.amount
                    ).toLocaleString(
                        "en-NG"
                    );


                // Format date

                const formattedDate =
                    formatPaymentDate(
                        payment.date
                    );


                row.innerHTML = `

                    <td>

                        <strong>
                            ${payment.payment}
                        </strong>

                        ${
                            payment.note
                                ? `
                                <small class="d-block text-muted">
                                    ${payment.note}
                                </small>
                                `
                                : ""
                        }

                    </td>


                    <td>

                        ${formattedAmount}

                    </td>


                    <td>

                        ${formattedDate}

                    </td>


                    <td>

                        <span class="status pending">

                            ${payment.status}

                        </span>

                    </td>

                `;


                tableBody.appendChild(row);

            }
        );

    }


    // =================================
    // FORMAT PAYMENT DATE
    // =================================

    function formatPaymentDate(
        dateValue
    ) {

        if (!dateValue) {

            return "Not specified";

        }


        const date =
            new Date(
                dateValue +
                "T00:00:00"
            );


        return date.toLocaleDateString(
            "en-GB",
            {
                day: "2-digit",
                month: "long",
                year: "numeric"
            }
        );

    }

});

document.addEventListener("DOMContentLoaded", function () {
    const hash = window.location.hash.replace("#", "");
    if (hash) setTimeout(() => openTab(hash), 100);
});

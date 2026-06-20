/* ==========================================================================
   MOCK DATABASES (In-Memory Database)
   ========================================================================== */

// Student Results Database
const RESULTS_DB = {
    "UGA2026001": {
        name: "Rohan Kumar Mahato",
        roll: "UGA2026001",
        class: "Class 10",
        marks: [
            { subject: "English Comm", obtained: 92, max: 100, grade: "A1" },
            { subject: "Mathematics", obtained: 98, max: 100, grade: "A1" },
            { subject: "Science (Phy/Chem/Bio)", obtained: 95, max: 100, grade: "A1" },
            { subject: "Social Science", obtained: 90, max: 100, grade: "A1" },
            { subject: "Hindi / Sanskrit", obtained: 95, max: 100, grade: "A1" }
        ],
        total: 470,
        percentage: "94%",
        status: "PASS (Distinction)"
    },
    "UGA2026002": {
        name: "Priya Kumari",
        roll: "UGA2026002",
        class: "Class 10",
        marks: [
            { subject: "English Comm", obtained: 88, max: 100, grade: "A2" },
            { subject: "Mathematics", obtained: 92, max: 100, grade: "A1" },
            { subject: "Science (Phy/Chem/Bio)", obtained: 94, max: 100, grade: "A1" },
            { subject: "Social Science", obtained: 85, max: 100, grade: "A2" },
            { subject: "Hindi / Sanskrit", obtained: 99, max: 100, grade: "A1" }
        ],
        total: 458,
        percentage: "91.6%",
        status: "PASS (Distinction)"
    },
    "UGA2026003": {
        name: "Vikram Kumar Saw",
        roll: "UGA2026003",
        class: "Class 8",
        marks: [
            { subject: "English Comm", obtained: 78, max: 100, grade: "B1" },
            { subject: "Mathematics", obtained: 85, max: 100, grade: "A2" },
            { subject: "Science", obtained: 80, max: 100, grade: "B1" },
            { subject: "Social Science", obtained: 72, max: 100, grade: "B2" },
            { subject: "Hindi", obtained: 88, max: 100, grade: "A2" }
        ],
        total: 403,
        percentage: "80.6%",
        status: "PASS (First Division)"
    }
};

// Faculty Directory
const FACULTY_DB = [
    {
        name: "Ashin Ansari",
        qualification: "Principal, M.A, D.el.ed, ADCA",
        department: "Science",
        bio: "Guided by passion for rural education. Focuses on holistic secondary development and tech-savviness.",
        image: "principal.png"
    },
    {
        name: "Mrs. Anjali Sen",
        qualification: "B.Ed, M.A. English Literature",
        department: "Languages",
        bio: "Specializes in communicative grammar, phonetic studies, and student elocution.",
        image: "https://images.unsplash.com/photo-1580894732444-8fecef2271ff?auto=format&fit=crop&q=80&w=250"
    },
    {
        name: "Mr. Anil Kumar Mahto",
        qualification: "M.Sc. Mathematics",
        department: "Science",
        bio: "Passionate about algebra algorithms and helping students prepare for state boards.",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250"
    },
    {
        name: "Miss Sunita Hansda",
        qualification: "M.A. History, B.Ed",
        department: "Social",
        bio: "Brings local culture and national histories alive using interactive smart classrooms.",
        image: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=250"
    },
    {
        name: "Mr. Rajeev Ranjan",
        qualification: "MCA, B.Sc. Computer Science",
        department: "Science",
        bio: "Teaches coding concepts, digital applications, and computer operations in the lab.",
        image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=250"
    },
    {
        name: "Mrs. Shashi Kumari",
        qualification: "Acharya (Sanskrit), M.A. Hindi",
        department: "Languages",
        bio: "Instructs secondary levels in Sanskrit literature, grammar rules, and cultural values.",
        image: "https://images.unsplash.com/photo-1594744803329-e58b31de215f?auto=format&fit=crop&q=80&w=250"
    }
];

// Gallery Images Database
const GALLERY_DB = [
    {
        title: "Integrated Physics & Chemistry Lab",
        category: "campus",
        desc: "Class 10 students performing titration trials.",
        image: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&q=80&w=400"
    },
    {
        title: "Annual Sports Meet Flag Off",
        category: "sports",
        desc: "Principal inaugurating the running event track.",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=400"
    },
    {
        title: "Interactive Smart Classroom",
        category: "campus",
        desc: "Learning biology with 3D visuals.",
        image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=400"
    },
    {
        title: "Cultural Annual Function",
        category: "events",
        desc: "Folk dance performances by senior secondary girls.",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=400"
    },
    {
        title: "Richly Stocked Library Wing",
        category: "campus",
        desc: "Reading hour session for junior classes.",
        image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=400"
    },
    {
        title: "Kabaddi Tournament Champion Trophy",
        category: "sports",
        desc: "School Kabaddi Team celebrating victory.",
        image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80&w=400"
    }
];

// Notices Database (Parent Corner / Admin Dashboard)
let NOTICES_DB = [
    {
        id: 1,
        date: "2026-06-18",
        title: "First Terminal Exam Schedule Out",
        desc: "Terminal exams for Classes 1 to 10 will begin on July 5th. Download schedules from the download section."
    },
    {
        id: 2,
        date: "2026-06-15",
        title: "Science Exhibition Registration Session",
        desc: "Students of Class 6 to 10 are invited to submit model concepts to their respective Science teachers."
    },
    {
        id: 3,
        date: "2026-06-10",
        title: "Uniform Compliance Notice",
        desc: "All pupils must attend assembly in neat summer white uniforms. Parents are requested to cooperate."
    }
];

// News Database
const NEWS_DB = [
    {
        title: "Ummed Global Academy Secures 100% Pass Rate in State Board Matric",
        date: "June 05, 2026",
        desc: "Our class 10 students scored high ranks in the Giridih district merit charts, marking another record year."
    },
    {
        title: "Inauguration of New Smart Classrooms",
        date: "May 20, 2026",
        desc: "Sri Ummed Singh inaugurated three smart screens to introduce video classes for Nursery to UKG blocks."
    }
];

// Events Database
const EVENTS_DB = [
    {
        day: "25",
        month: "Jun",
        title: "Parent-Teacher Council Meet",
        desc: "09:00 AM onwards. Discussion on student quarterly targets."
    },
    {
        day: "12",
        month: "Jul",
        title: "Annual Sports Meet Opening Ceremony",
        desc: "Inaugural march past by school houses on the ground."
    }
];

// Admin Submission Logs (For Admin Dashboard Mock)
let ADMISSIONS_LOG = [
    { ref: "UGA2026-9011", name: "Sumit Kumar Saw", class: "Class 6", parent: "Ramesh Saw", phone: "9876543210", address: "PO Chatro, Giridih" },
    { ref: "UGA2026-9012", name: "Anisha Kumari", class: "Nursery", parent: "Suresh Das", phone: "9988776655", address: "PS Deori, Giridih" }
];

let CONTACTS_LOG = [
    { name: "Manoj Kumar Mahato", phone: "9112233445", subject: "Class 10 Syllabus Query", message: "When will the syllabus booklets be distributed to students?" }
];

let ENQUIRIES_LOG = [
    { name: "Geeta Devi", phone: "9001100220", queryClass: "Class 3", message: "Is school transport bus service available for PO Chatro area?" }
];

// Active Testimonial index
let currentTestimonialIndex = 0;
const TESTIMONIALS = [
    {
        quote: "Ummed Global Academy has transformed our child's outlook on learning. The quality of English instruction and the dedication of the science teachers are outstanding for Giridih district.",
        author: "Mr. Ramesh Chandra Mahato",
        sub: "Parent of Class 8 Student"
    },
    {
        quote: "The teachers are extremely supportive and ensure that even complex subjects like mathematics are taught using simple daily activities. Highly satisfied with the Smart classroom upgrades.",
        author: "Mrs. Shanti Devi",
        sub: "Parent of Class 2 Student"
    },
    {
        quote: "I passed class 10 from UGA with 94%. The computer labs and guidance from the faculty helped me prepare for my admission in higher secondary science streams easily.",
        author: "Rohan Kumar Mahato",
        sub: "Alumni (Class 10 Topper)"
    }
];

/* ==========================================================================
   INITIALIZATION & ROUTING
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    // 1. Setup Hash-based Router
    window.addEventListener("hashchange", handleRouting);
    handleRouting(); // trigger router on load

    // 2. Setup Mobile Navigation Menu
    setupMobileNav();

    // 3. Populate dynamic feeds
    populateHomeFeeds();
    populateSubpagesData();
    updateAdminStatsBadges();

    // 4. Initialize Testimonials slider rotation
    setInterval(nextTestimonial, 8000);

    // 5. Setup search events
    setupSearchListeners();

    // 6. Apply Saved Theme preference
    applySavedTheme();
});

// Router Handler
function handleRouting() {
    let hash = window.location.hash || "#home";
    
    // Close mobile nav menu if open
    const navMenu = document.querySelector(".nav-menu");
    if (navMenu) navMenu.classList.remove("active");

    // Remove active class from all pages and nav links
    document.querySelectorAll(".page-view").forEach(page => page.classList.remove("active"));
    document.querySelectorAll(".nav-link").forEach(link => link.classList.remove("active"));

    // Find target page view
    const targetPage = document.querySelector(hash);
    if (targetPage) {
        targetPage.classList.add("active");
        
        // Match nav link active class
        const activeLink = document.querySelector(`.nav-link[href='${hash}']`);
        if (activeLink) {
            activeLink.classList.add("active");
        } else {
            // Check dropdown links
            const dropActiveLink = document.querySelector(`.dropdown-menu a[href='${hash}']`);
            if (dropActiveLink) {
                // Set parent nav-link as active
                const parentLink = dropActiveLink.closest(".dropdown-item").querySelector(".nav-link");
                if (parentLink) parentLink.classList.add("active");
            }
        }
    } else {
        // Fallback to home
        document.querySelector("#home").classList.add("active");
        document.querySelector(".nav-link[href='#home']").classList.add("active");
        window.location.hash = "#home";
    }

    // Scroll back to top smoothly
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Animate stats if Home page is active
    if (hash === "#home") {
        initStatsCounters();
    }
}

// Mobile Navbar Toggle
function setupMobileNav() {
    const toggleBtn = document.querySelector(".mobile-nav-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const dropdownItem = document.querySelector(".dropdown-item");

    if (toggleBtn && navMenu) {
        toggleBtn.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });
    }

    // Handle mobile sub-dropdown toggles
    if (dropdownItem) {
        dropdownItem.querySelector("a").addEventListener("click", (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdownItem.classList.toggle("open-mobile");
            }
        });
    }
}

/* ==========================================================================
   STATS COUNTERS
   ========================================================================== */
function initStatsCounters() {
    const counterElements = document.querySelectorAll(".stat-number");
    counterElements.forEach(element => {
        element.innerText = "0";
        const target = +element.getAttribute("data-target");
        const speed = target / 50; // increment steps
        
        let current = 0;
        const updateCounter = () => {
            if (current < target) {
                current += speed;
                element.innerText = Math.ceil(current) + (target === 100 && element.closest(".stat-item").innerText.includes("%") ? "%" : "+");
                setTimeout(updateCounter, 20);
            } else {
                element.innerText = target + (target === 100 && element.closest(".stat-item").innerText.includes("%") ? "%" : "+");
            }
        };
        updateCounter();
    });
}

/* ==========================================================================
   POPULATE FEEDS & SUBPAGES MOCK DATABASE DISPLAY
   ========================================================================== */
function populateHomeFeeds() {
    // 1. Populate latest news mini items on home
    const homeNewsContainer = document.getElementById("home-news-list");
    if (homeNewsContainer) {
        homeNewsContainer.innerHTML = NEWS_DB.map(news => `
            <div class="news-item-mini">
                <span class="mini-meta"><i class="fa-solid fa-clock"></i> ${news.date}</span>
                <h4>${news.title}</h4>
                <p class="help-text">${news.desc.substring(0, 75)}...</p>
            </div>
        `).join("");
    }

    // 2. Populate upcoming events mini items on home
    const homeEventsContainer = document.getElementById("home-events-list");
    if (homeEventsContainer) {
        homeEventsContainer.innerHTML = EVENTS_DB.map(event => `
            <div class="event-item-mini flex-align-center">
                <span class="event-date-badge">${event.day} ${event.month}</span>
                <div>
                    <h4>${event.title}</h4>
                    <p class="help-text">${event.desc}</p>
                </div>
            </div>
        `).join("");
    }

    // 3. Populate Gallery Preview items on home
    const homeGalleryContainer = document.getElementById("home-gallery-preview");
    if (homeGalleryContainer) {
        // take first 3 images from database
        homeGalleryContainer.innerHTML = GALLERY_DB.slice(0, 3).map(item => `
            <div class="gallery-preview-card">
                <img src="${item.image}" alt="${item.title}">
                <div class="gallery-overlay">
                    <div class="gallery-info">
                        <h4>${item.title}</h4>
                        <p>${item.desc}</p>
                    </div>
                </div>
            </div>
        `).join("");
    }
}

function populateSubpagesData() {
    // 1. Populate Faculty profiles on Faculty Subpage
    renderFaculty(FACULTY_DB);

    // 2. Populate gallery on Gallery Subpage
    renderGallery(GALLERY_DB);

    // 3. Populate Notices on Parent Corner Subpage notice board
    renderNoticesList();

    // 4. Populate dynamic full lists on News & Events subpage
    const newsTimelineFull = document.getElementById("news-timeline-full-list");
    if (newsTimelineFull) {
        newsTimelineFull.innerHTML = NEWS_DB.map(news => `
            <div class="news-block-full">
                <span class="notice-meta"><i class="fa-solid fa-clock"></i> ${news.date}</span>
                <h3>${news.title}</h3>
                <p>${news.desc}</p>
            </div>
        `).join("");
    }

    const eventsListFull = document.getElementById("events-list-full-list");
    if (eventsListFull) {
        eventsListFull.innerHTML = EVENTS_DB.map(event => `
            <div class="event-block-full">
                <div class="event-full-date">
                    <span class="day">${event.day}</span>
                    <span class="month">${event.month}</span>
                </div>
                <div class="event-full-details">
                    <h3>${event.title}</h3>
                    <p>${event.desc}</p>
                </div>
            </div>
        `).join("");
    }
}

// Render Faculty directory dynamically
function renderFaculty(teachers) {
    const facultyCardsWrapper = document.getElementById("faculty-cards-wrapper");
    if (facultyCardsWrapper) {
        facultyCardsWrapper.innerHTML = teachers.map(tch => `
            <div class="teacher-card">
                <div class="teacher-img-wrapper">
                    <img src="${tch.image}" alt="Teacher ${tch.name}">
                    <span class="teacher-dept-badge">${tch.department} Dept</span>
                </div>
                <div class="teacher-info-box">
                    <h4>${tch.name}</h4>
                    <p class="qualification">${tch.qualification}</p>
                    <p class="bio">${tch.bio}</p>
                </div>
            </div>
        `).join("");
    }
}

// Filter Faculty by department
function filterFaculty(dept) {
    // update active tab class
    const tabButtons = document.querySelectorAll("#faculty-tabs-container .tab-btn");
    tabButtons.forEach(btn => {
        if (btn.getAttribute("onclick").includes(dept)) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    if (dept === 'all') {
        renderFaculty(FACULTY_DB);
    } else {
        const filtered = FACULTY_DB.filter(tch => tch.department === dept || (dept === 'Languages' && (tch.department === 'Languages')) || (dept === 'Social' && tch.department === 'Social'));
        renderFaculty(filtered);
    }
}

// Render Gallery items dynamically
function renderGallery(galleryItems) {
    const galleryItemsWrapper = document.getElementById("gallery-items-wrapper");
    if (galleryItemsWrapper) {
        galleryItemsWrapper.innerHTML = galleryItems.map(item => `
            <div class="gallery-card">
                <img src="${item.image}" alt="${item.title}">
                <div class="gallery-card-overlay">
                    <h4>${item.title}</h4>
                    <p>${item.desc}</p>
                </div>
            </div>
        `).join("");
    }
}

// Filter Gallery items
function filterGallery(category) {
    // update active tab class
    const tabButtons = document.querySelectorAll("#gallery .gallery-tabs .tab-btn");
    tabButtons.forEach(btn => {
        if (btn.getAttribute("onclick").includes(category)) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    if (category === 'all') {
        renderGallery(GALLERY_DB);
    } else {
        const filtered = GALLERY_DB.filter(item => item.category === category);
        renderGallery(filtered);
    }
}

// Render notices list in parent corner & admin panel
function renderNoticesList() {
    const parentNoticesBoardList = document.getElementById("parent-notices-board-list");
    if (parentNoticesBoardList) {
        parentNoticesBoardList.innerHTML = NOTICES_DB.map(notice => `
            <div class="parent-notice-card">
                <span class="notice-meta"><i class="fa-solid fa-calendar"></i> Posted: ${notice.date}</span>
                <h4>${notice.title}</h4>
                <p>${notice.desc}</p>
            </div>
        `).join("");
    }

    const adminNoticesTable = document.getElementById("admin-notices-table-body");
    if (adminNoticesTable) {
        adminNoticesTable.innerHTML = NOTICES_DB.map(notice => `
            <tr>
                <td>${notice.date}</td>
                <td><strong>${notice.title}</strong></td>
                <td>${notice.desc}</td>
                <td><button class="btn btn-outline btn-xs" onclick="deleteNotice(${notice.id})" style="border-color:var(--error); color:var(--error);"><i class="fa-solid fa-trash"></i> Delete</button></td>
            </tr>
        `).join("");
    }
}

/* ==========================================================================
   MODAL WINDOW CONTROLS
   ========================================================================== */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add("active");
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove("active");
    }
}

/* ==========================================================================
   INTERACTIVE FEATURES & FORMS SUBMISSIONS
   ========================================================================== */

// 1. Interactive Fee Calculator on Admission Page
function calculateFees() {
    const classRange = document.getElementById("calc-class-select").value;
    
    let admission = 1500;
    let tuition = 600;
    let exam = 500;
    
    if (classRange === 'primary') {
        admission = 1000;
        tuition = 500;
        exam = 400;
    } else if (classRange === 'middle') {
        admission = 2000;
        tuition = 800;
        exam = 600;
    } else if (classRange === 'high') {
        admission = 2500;
        tuition = 1000;
        exam = 800;
    }

    const total = admission + tuition + exam;
    
    document.getElementById("calc-admission-fee").innerText = `₹${admission.toLocaleString()}`;
    document.getElementById("calc-tuition-fee").innerText = `₹${tuition.toLocaleString()}`;
    document.getElementById("calc-exam-fee").innerText = `₹${exam.toLocaleString()}`;
    document.getElementById("calc-total-fee").innerText = `₹${total.toLocaleString()}`;
}

// 2. Admission Form Submit Handler
function handleAdmissionSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById("adm-student-name").value;
    const applyClass = document.getElementById("adm-class").value;
    const dob = document.getElementById("adm-dob").value;
    const parentName = document.getElementById("adm-parent-name").value;
    const phone = document.getElementById("adm-phone").value;
    const address = document.getElementById("adm-address").value;
    
    // Generate mock reference code
    const randCode = "UGA2026-" + Math.floor(1000 + Math.random() * 9000);
    
    // Create admission object and push to Log Database
    const newAdmission = { ref: randCode, name, class: applyClass, dob, parent: parentName, phone, address };
    ADMISSIONS_LOG.push(newAdmission);

    // Update displays and buttons
    document.getElementById("registration-ref-id").innerText = randCode;
    document.getElementById("online-admission-form").classList.add("hidden");
    document.getElementById("admission-form-success").classList.remove("hidden");

    // Update admin panel lists
    updateAdminDashboardLists();
    updateAdminStatsBadges();
}

// 3. Enquiry Form Submit Handler
function handleEnquirySubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById("enq-name").value;
    const phone = document.getElementById("enq-phone").value;
    const queryClass = document.getElementById("enq-class").value;
    const message = document.getElementById("enq-message").value;

    const newEnquiry = { name, phone, queryClass, message };
    ENQUIRIES_LOG.push(newEnquiry);

    document.getElementById("quick-enquiry-form").reset();
    document.getElementById("quick-enquiry-form").classList.add("hidden");
    document.getElementById("enquiry-form-success").classList.remove("hidden");
    
    setTimeout(() => {
        document.getElementById("enquiry-form-success").classList.add("hidden");
        document.getElementById("quick-enquiry-form").classList.remove("hidden");
    }, 4000);

    updateAdminStatsBadges();
}

// 4. Contact Us Page Form Submit Handler
function handleContactSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById("cnt-name").value;
    const phone = document.getElementById("cnt-phone").value;
    const subject = document.getElementById("cnt-subject").value;
    const message = document.getElementById("cnt-message").value;

    const randRef = "UGA-MSG-" + Math.floor(1000 + Math.random() * 9000);

    const newContact = { name, phone, subject, message };
    CONTACTS_LOG.push(newContact);

    document.getElementById("contact-ref-id").innerText = randRef;
    document.getElementById("campus-contact-form").classList.add("hidden");
    document.getElementById("contact-form-success").classList.remove("hidden");

    updateAdminDashboardLists();
    updateAdminStatsBadges();
}

// 5. Academic Results Search Function
function searchStudentResult() {
    const rollNo = document.getElementById("result-roll-number").value.trim().toUpperCase();
    const displayCard = document.getElementById("student-report-card-display");
    const errorCard = document.getElementById("result-error-msg");

    displayCard.classList.add("hidden");
    errorCard.classList.add("hidden");

    if (RESULTS_DB[rollNo]) {
        const student = RESULTS_DB[rollNo];
        
        // Update labels
        document.getElementById("rep-name").innerText = student.name;
        document.getElementById("rep-roll").innerText = student.roll;
        document.getElementById("rep-class").innerText = student.class;
        
        // Populate marks table rows
        const tableBody = document.getElementById("report-table-body");
        tableBody.innerHTML = student.marks.map(m => `
            <tr>
                <td>${m.subject}</td>
                <td>${m.max}</td>
                <td><strong>${m.obtained}</strong></td>
                <td>${m.grade}</td>
            </tr>
        `).join("");

        document.getElementById("rep-total").innerText = `${student.total} / 500`;
        document.getElementById("rep-percentage").innerText = student.percentage;
        document.getElementById("rep-status").innerText = student.status;

        // Change color based on PASS/FAIL status
        const statusEl = document.getElementById("rep-status");
        if (student.status.includes("FAIL")) {
            statusEl.className = "text-red";
        } else {
            statusEl.className = "text-green";
        }

        displayCard.classList.remove("hidden");
    } else {
        errorCard.classList.remove("hidden");
    }
}

// Print Report Card function
function printReportCard() {
    const reportContent = document.getElementById("student-report-card-display").innerHTML;
    const printWindow = window.open("", "_blank");
    printWindow.document.write(`
        <html>
        <head>
            <title>Student Report Card Print - Ummed Global Academy</title>
            <style>
                body { font-family: sans-serif; padding: 40px; line-height: 1.5; }
                .report-header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 15px; margin-bottom: 20px; }
                .report-meta { display: grid; grid-template-columns: repeat(2, 1fr); margin-bottom: 20px; border: 1px solid #000; padding: 15px; }
                table { width: 100%; border-collapse: collapse; margin-bottom: 25px; }
                th, td { border: 1px solid #000; padding: 10px; text-align: left; }
                .report-footer { margin-top: 30px; }
                .report-summary-line { display: flex; justify-content: space-between; font-weight: bold; font-size: 1.1em; border-bottom: 1px solid #000; padding-bottom: 10px; }
                .report-signs { display: flex; justify-content: space-between; margin-top: 50px; }
                .sign-block { width: 200px; border-top: 1px solid #000; text-align: center; padding-top: 5px; font-size: 0.85em; }
                .btn { display:none; }
            </style>
        </head>
        <body>
            ${reportContent}
        </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
}

// 6. Testimonial Slider Controls
function nextTestimonial() {
    currentTestimonialIndex = (currentTestimonialIndex + 1) % TESTIMONIALS.length;
    updateTestimonialDisplay();
}

function prevTestimonial() {
    currentTestimonialIndex = (currentTestimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    updateTestimonialDisplay();
}

function updateTestimonialDisplay() {
    const container = document.getElementById("parent-testimonial-carousel");
    if (container) {
        const item = TESTIMONIALS[currentTestimonialIndex];
        container.innerHTML = `
            <div class="testimonial-slide active">
                <p class="testimonial-quote">"${item.quote}"</p>
                <h4 class="testimonial-author">${item.author}</h4>
                <p class="testimonial-author-sub">${item.sub}</p>
            </div>
        `;
    }
}

// 7. Brochure Download trigger
function downloadBrochure() {
    alert("Downloading Ummed Global Academy Admission Brochure PDF...\n(This is a simulated brochure download for session 2026-27).");
}

function downloadCalendar() {
    alert("Downloading Academic Calendar 2026-27 (PDF)...\n(This is a simulated academic calendar containing holiday lists, exam schedules).");
}

/* ==========================================================================
   USER PORTAL LOGINS & MOCK DASHBOARDS
   ========================================================================== */

// 1. Student Login
function handleStudentLogin(event) {
    event.preventDefault();
    
    const uid = document.getElementById("std-uid").value.trim();
    const pwd = document.getElementById("std-pwd").value;

    if (uid === "UGA-2026-01" && pwd === "student123") {
        closeModal("student-login-modal");
        
        // Set dynamic credentials on dashboard
        document.getElementById("std-dash-name").innerText = "Rohan Kumar Mahato";
        document.getElementById("std-dash-class").innerText = "Class 10 | Enrollment ID: UGA-2026-01";
        
        openModal("student-dashboard-overlay");
    } else {
        alert("Incorrect Student Credentials. Use UGA-2026-01 and student123.");
    }
}

function logoutStudent() {
    closeModal("student-dashboard-overlay");
    document.getElementById("student-login-form").reset();
}

// 2. Teacher Login
function handleTeacherLogin(event) {
    event.preventDefault();

    const uid = document.getElementById("tch-uid").value.trim();
    const pwd = document.getElementById("tch-pwd").value;

    if (uid === "UGA-TCH-01" && pwd === "teacher123") {
        closeModal("teacher-login-modal");
        
        document.getElementById("tch-dash-name").innerText = "Ashin Ansari";
        document.getElementById("tch-dash-role").innerText = "Principal | Ummed Global Academy";
        
        openModal("teacher-dashboard-overlay");
    } else {
        alert("Incorrect Staff Credentials. Use UGA-TCH-01 and teacher123.");
    }
}

function logoutTeacher() {
    closeModal("teacher-dashboard-overlay");
    document.getElementById("teacher-login-form").reset();
}

// Teacher Dashboard Tab Swappings
function switchTeacherTab(tab) {
    const btnHw = document.getElementById("tch-tab-hw");
    const btnMarks = document.getElementById("tch-tab-marks");
    const panelHw = document.getElementById("tch-panel-hw");
    const panelMarks = document.getElementById("tch-panel-marks");

    if (tab === 'hw') {
        btnHw.classList.add("active");
        btnMarks.classList.remove("active");
        panelHw.classList.remove("hidden");
        panelMarks.classList.add("hidden");
    } else {
        btnHw.classList.remove("active");
        btnMarks.classList.add("active");
        panelHw.classList.add("hidden");
        panelMarks.classList.remove("hidden");
    }
}

// Teacher updates student marks
function updateMarks(roll, inputIndex) {
    const mathVal = +document.getElementById(`marks-math-${inputIndex}`).value;
    const sciVal = +document.getElementById(`marks-sci-${inputIndex}`).value;

    if (RESULTS_DB[roll]) {
        // update math
        RESULTS_DB[roll].marks[1].obtained = mathVal;
        RESULTS_DB[roll].marks[1].grade = mathVal >= 90 ? "A1" : mathVal >= 80 ? "A2" : "B1";
        
        // update science
        RESULTS_DB[roll].marks[2].obtained = sciVal;
        RESULTS_DB[roll].marks[2].grade = sciVal >= 90 ? "A1" : sciVal >= 80 ? "A2" : "B1";

        // recalculate total
        let total = 0;
        RESULTS_DB[roll].marks.forEach(m => total += m.obtained);
        RESULTS_DB[roll].total = total;
        RESULTS_DB[roll].percentage = (total / 5).toFixed(1) + "%";

        alert(`Marks for ${RESULTS_DB[roll].name} (${roll}) updated successfully!\nVerify by searching this roll number in the Results Page.`);
    }
}

// Teacher posts new homework
function handlePostHomework(event) {
    event.preventDefault();
    const targetClass = document.getElementById("hw-post-class").value;
    const subject = document.getElementById("hw-post-subject").value;
    const desc = document.getElementById("hw-post-desc").value;

    // Prepend to student corner homework feed wrapper
    const container = document.querySelector(".homework-feed-card");
    if (container) {
        const hwBlock = document.createElement("div");
        hwBlock.className = "hw-item";
        hwBlock.innerHTML = `
            <span class="hw-meta">${targetClass} | ${subject} | Date: Today (Just Posted)</span>
            <p>${desc}</p>
        `;
        // insert after the heading h4
        container.insertBefore(hwBlock, container.children[1]);
    }

    alert(`Class Assignment posted to Student Corner for ${targetClass}!`);
    document.getElementById("post-homework-form").reset();
    closeModal("teacher-dashboard-overlay");
    window.location.hash = "#student-corner";
}

// 3. Online Fee Payment Mock Submission
function handleFeePaymentSubmit(event) {
    event.preventDefault();
    const roll = document.getElementById("pay-roll").value.trim().toUpperCase();
    const amt = document.getElementById("pay-amount").value;

    document.getElementById("pay-out-amt").innerText = `₹${parseInt(amt).toLocaleString()}`;
    
    // Hide form, show success state
    document.getElementById("online-fee-payment-form").classList.add("hidden");
    document.getElementById("fee-payment-success").classList.remove("hidden");
}

/* ==========================================================================
   DYNAMIC ADMIN CONTROL DASHBOARD (Admin Panel)
   ========================================================================== */
function switchAdminTab(tab) {
    // Buttons
    document.getElementById("adm-btn-admissions").classList.remove("active");
    document.getElementById("adm-btn-notices").classList.remove("active");
    document.getElementById("adm-btn-logs").classList.remove("active");

    // Panels
    document.getElementById("admin-panel-admissions").classList.add("hidden");
    document.getElementById("admin-panel-notices").classList.add("hidden");
    document.getElementById("admin-panel-logs").classList.add("hidden");

    // Select target
    document.getElementById(`adm-btn-${tab}`).classList.add("active");
    document.getElementById(`admin-panel-${tab}`).classList.remove("hidden");
}

// Update badges on admin screen
function updateAdminStatsBadges() {
    const badgeAdm = document.getElementById("adm-count-badge");
    const badgeEnq = document.getElementById("enq-count-badge");
    const badgeLog = document.getElementById("contact-count-badge");
    const badgeNot = document.getElementById("notice-count-badge");

    if (badgeAdm) badgeAdm.innerText = ADMISSIONS_LOG.length;
    if (badgeEnq) badgeEnq.innerText = ENQUIRIES_LOG.length;
    if (badgeLog) badgeLog.innerText = CONTACTS_LOG.length;
    if (badgeNot) badgeNot.innerText = NOTICES_DB.length;
}

// Populate tables inside the admin modal
function updateAdminDashboardLists() {
    // 1. Admission log table
    const admTable = document.getElementById("admin-admissions-table-body");
    if (admTable) {
        admTable.innerHTML = ADMISSIONS_LOG.map(row => `
            <tr>
                <td><span class="badge badge-green">${row.ref}</span></td>
                <td><strong>${row.name}</strong></td>
                <td>${row.class}</td>
                <td>${row.parent}</td>
                <td>${row.phone}</td>
                <td><span class="help-text">${row.address}</span></td>
            </tr>
        `).join("");
    }

    // 2. Contact Us logs table
    const contactTable = document.getElementById("admin-contacts-table-body");
    if (contactTable) {
        contactTable.innerHTML = CONTACTS_LOG.map(row => `
            <tr>
                <td><strong>${row.name}</strong></td>
                <td>${row.phone}</td>
                <td>${row.subject}</td>
                <td><span class="help-text">${row.message}</span></td>
            </tr>
        `).join("");
    }
}

// Initialize tables once modal opens
const adminPanelBtn = document.querySelector(".btn-admin");
if (adminPanelBtn) {
    adminPanelBtn.addEventListener("click", () => {
        updateAdminDashboardLists();
        renderNoticesList();
        updateAdminStatsBadges();
    });
}

// Admin publishes notice
function handlePublishNotice(event) {
    event.preventDefault();
    const title = document.getElementById("adm-notice-title").value;
    const date = document.getElementById("adm-notice-date").value;
    const desc = document.getElementById("adm-notice-body").value;

    const newId = NOTICES_DB.length ? NOTICES_DB[NOTICES_DB.length - 1].id + 1 : 1;
    const newNotice = { id: newId, date, title, desc };
    NOTICES_DB.unshift(newNotice); // prepend

    // 1. Add to ticker announcements lists
    const tickerList = document.getElementById("global-ticker-list");
    if (tickerList) {
        const item = document.createElement("span");
        item.className = "ticker-item";
        item.innerText = `${title}! Register or see details in parent portal.`;
        tickerList.insertBefore(item, tickerList.firstChild);
    }

    // Refresh lists
    renderNoticesList();
    updateAdminStatsBadges();
    
    alert(`Circular Notice published successfully!\nVerify by checking the announcements ticker or visiting the Parent Corner.`);
    document.getElementById("admin-add-notice-form").reset();
}

// Admin deletes a notice
function deleteNotice(id) {
    NOTICES_DB = NOTICES_DB.filter(n => n.id !== id);
    renderNoticesList();
    updateAdminStatsBadges();
}

/* ==========================================================================
   GLOBAL SEARCH BAR FUNCTIONALITY
   ========================================================================== */
const SEARCH_KEYWORDS = [
    { text: "Admission Process & Guidelines", page: "#admission" },
    { text: "Online Admission Form", page: "#admission" },
    { text: "Curriculum Nursery to Class 10", page: "#academics" },
    { text: "Student Examination System", page: "#academics" },
    { text: "Academic Fee Structure", page: "#admission" },
    { text: "Check Student Report Card (Results)", page: "#results" },
    { text: "Photo & Video Gallery Events", page: "#gallery" },
    { text: "Science and Computer Labs Facilities", page: "#facilities" },
    { text: "Library & Smart Classrooms Infrastructure", page: "#facilities" },
    { text: "Daily Student Homework Assignments", page: "#student-corner" },
    { text: "Download Syllabus & Calendar booklets", page: "#student-corner" },
    { text: "Circular Notices & Parental guidelines", page: "#parent-corner" },
    { text: "Online Fee Payment Portal Mock", modal: "online-fee-payment-modal" },
    { text: "Teacher Directory & Department profiles", page: "#faculty" },
    { text: "Contact Campus address & Helpline number", page: "#contact" }
];

function setupSearchListeners() {
    const input = document.getElementById("global-search-input");
    const dropdown = document.getElementById("search-results-dropdown");

    if (input && dropdown) {
        input.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase().trim();
            dropdown.innerHTML = "";

            if (!query) {
                dropdown.classList.add("hidden");
                return;
            }

            const matches = SEARCH_KEYWORDS.filter(k => k.text.toLowerCase().includes(query));

            if (matches.length > 0) {
                dropdown.innerHTML = matches.map(m => {
                    if (m.page) {
                        return `<div class="search-result-item" onclick="navigateFromSearch('${m.page}')">${m.text}</div>`;
                    } else if (m.modal) {
                        return `<div class="search-result-item" onclick="triggerModalFromSearch('${m.modal}')">${m.text}</div>`;
                    }
                }).join("");
                dropdown.classList.remove("hidden");
            } else {
                dropdown.innerHTML = `<div class="search-result-item" style="cursor:default; color:var(--text-muted);">No results found...</div>`;
                dropdown.classList.remove("hidden");
            }
        });

        // Hide search result dropdown on clicking outside
        document.addEventListener("click", (e) => {
            if (!input.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.classList.add("hidden");
            }
        });
    }
}

function triggerGlobalSearch() {
    const input = document.getElementById("global-search-input");
    const query = input.value.toLowerCase().trim();
    if (!query) return;

    // Find first match and navigate to it
    const match = SEARCH_KEYWORDS.find(k => k.text.toLowerCase().includes(query));
    if (match) {
        if (match.page) {
            navigateFromSearch(match.page);
        } else if (match.modal) {
            triggerModalFromSearch(match.modal);
        }
        input.value = "";
        document.getElementById("search-results-dropdown").classList.add("hidden");
    } else {
        alert(`No direct shortcut found for "${query}". Try searching "admission", "fees", "homework", or "results".`);
    }
}

function navigateFromSearch(pageHash) {
    window.location.hash = pageHash;
    document.getElementById("search-results-dropdown").classList.add("hidden");
    document.getElementById("global-search-input").value = "";
}

function triggerModalFromSearch(modalId) {
    openModal(modalId);
    document.getElementById("search-results-dropdown").classList.add("hidden");
    document.getElementById("global-search-input").value = "";
}

// Toggle Dark/Light Theme
function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById("theme-toggle-btn");
    
    if (body.classList.contains("dark-theme")) {
        body.classList.remove("dark-theme");
        localStorage.setItem("theme", "light");
        if (btn) btn.innerHTML = '<i class="fa-solid fa-moon"></i> Theme';
    } else {
        body.classList.add("dark-theme");
        localStorage.setItem("theme", "dark");
        if (btn) btn.innerHTML = '<i class="fa-solid fa-sun"></i> Theme';
    }
}

// Apply Saved Theme on Page Load
function applySavedTheme() {
    const savedTheme = localStorage.getItem("theme");
    const body = document.body;
    const btn = document.getElementById("theme-toggle-btn");
    
    if (savedTheme === "dark") {
        body.classList.add("dark-theme");
        if (btn) btn.innerHTML = '<i class="fa-solid fa-sun"></i> Theme';
    } else {
        body.classList.remove("dark-theme");
        if (btn) btn.innerHTML = '<i class="fa-solid fa-moon"></i> Theme';
    }
}

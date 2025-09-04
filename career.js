// Career Page JavaScript

// Job data array
const jobsData = [
    {
        id: 1,
        title: "Senior Full-Stack Developer",
        location: "Lahore, Pakistan",
        department: "Development",
        type: "Full-time",
        salary: "$3K - $5K",
        icon: "fas fa-code",
        tags: ["React", "Node.js", "MongoDB"],
        description: "We're looking for an experienced Full-Stack Developer to join our development team. You'll be responsible for building scalable web applications and working with cutting-edge technologies.",
        requirements: [
            "5+ years of experience in full-stack development",
            "Proficiency in React, Node.js, and MongoDB",
            "Experience with RESTful APIs and microservices",
            "Strong problem-solving and communication skills",
            "Experience with Git and agile methodologies"
        ],
        responsibilities: [
            "Develop and maintain web applications",
            "Collaborate with cross-functional teams",
            "Write clean, maintainable code",
            "Participate in code reviews",
            "Mentor junior developers"
        ]
    },
    {
        id: 2,
        title: "UI/UX Designer",
        location: "Remote",
        department: "Design",
        type: "Full-time",
        salary: "$2.5K - $4K",
        icon: "fas fa-palette",
        tags: ["Figma", "Adobe XD", "Sketch"],
        description: "Join our design team to create beautiful and intuitive user experiences. You'll work on web and mobile applications, collaborating with developers and product managers.",
        requirements: [
            "3+ years of experience in UI/UX design",
            "Proficiency in Figma, Adobe XD, or Sketch",
            "Strong portfolio showcasing web and mobile designs",
            "Understanding of user-centered design principles",
            "Experience with design systems and component libraries"
        ],
        responsibilities: [
            "Create user interface designs",
            "Conduct user research and usability testing",
            "Collaborate with product managers and developers",
            "Maintain design consistency across products",
            "Create interactive prototypes"
        ]
    },
    {
        id: 3,
        title: "Digital Marketing Specialist",
        location: "Karachi, Pakistan",
        department: "Marketing",
        type: "Full-time",
        salary: "$2K - $3.5K",
        icon: "fas fa-bullhorn",
        tags: ["SEO", "Google Ads", "Social Media"],
        description: "Drive our digital marketing initiatives and help grow our online presence. You'll manage campaigns, analyze performance, and develop marketing strategies.",
        requirements: [
            "2+ years of experience in digital marketing",
            "Experience with Google Ads and Facebook Ads",
            "Knowledge of SEO best practices",
            "Analytical skills and data-driven approach",
            "Experience with marketing automation tools"
        ],
        responsibilities: [
            "Manage digital advertising campaigns",
            "Optimize website for search engines",
            "Create and execute social media strategies",
            "Analyze campaign performance and ROI",
            "Generate marketing reports and insights"
        ]
    },
    {
        id: 4,
        title: "Mobile App Developer",
        location: "Remote",
        department: "Development",
        type: "Full-time",
        salary: "$3K - $5K",
        icon: "fas fa-mobile-alt",
        tags: ["React Native", "Flutter", "Android"],
        description: "Create amazing mobile experiences for iOS and Android platforms. You'll work on cross-platform development using React Native and Flutter.",
        requirements: [
            "3+ years of experience in mobile development",
            "Experience with React Native or Flutter",
            "Knowledge of iOS and Android development",
            "Understanding of mobile app architecture",
            "Experience with app store deployment"
        ],
        responsibilities: [
            "Develop cross-platform mobile applications",
            "Optimize app performance and user experience",
            "Collaborate with design and backend teams",
            "Maintain and update existing applications",
            "Ensure app store compliance"
        ]
    },
    {
        id: 5,
        title: "Sales Manager",
        location: "Islamabad, Pakistan",
        department: "Sales",
        type: "Full-time",
        salary: "$4K - $6K",
        icon: "fas fa-chart-line",
        tags: ["B2B Sales", "CRM", "Leadership"],
        description: "Lead our sales team and drive revenue growth. You'll manage client relationships, develop sales strategies, and mentor junior sales representatives.",
        requirements: [
            "5+ years of experience in B2B sales",
            "Proven track record of meeting sales targets",
            "Experience with CRM systems",
            "Strong leadership and communication skills",
            "Experience in the technology industry"
        ],
        responsibilities: [
            "Lead and manage the sales team",
            "Develop and execute sales strategies",
            "Build and maintain client relationships",
            "Analyze sales data and market trends",
            "Train and mentor sales representatives"
        ]
    },
    {
        id: 6,
        title: "Technical Support Specialist",
        location: "Remote",
        department: "Support",
        type: "Full-time",
        salary: "$1.5K - $2.5K",
        icon: "fas fa-headset",
        tags: ["Customer Service"," TSS"," TSP"],
        description: "Provide excellent technical support to our clients. You'll troubleshoot issues, answer questions, and ensure customer satisfaction.",
        requirements: [
            "2+ years of experience in technical support",
            "Strong troubleshooting and problem-solving skills",
            "Excellent communication and customer service skills",
            "Knowledge of web technologies and software",
            "Experience with support ticketing systems"
        ],
        responsibilities: [
            "Provide technical support to clients",
            "Troubleshoot software and hardware issues",
            "Document support cases and solutions",
            "Escalate complex issues to appropriate teams",
            "Maintain knowledge base and documentation"
        ]
    }
];

// DOM elements
const jobSearchInput = document.getElementById('jobSearch');
const locationFilter = document.getElementById('locationFilter');
const departmentFilter = document.getElementById('departmentFilter');
const searchBtn = document.getElementById('searchBtn');
const jobCardsContainer = document.getElementById('jobCards');
const jobCountElement = document.getElementById('jobCount');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const jobDetailsModal = new bootstrap.Modal(document.getElementById('jobDetailsModal'));
const modalJobTitle = document.getElementById('modalJobTitle');
const modalJobContent = document.getElementById('modalJobContent');
const modalApplyBtn = document.getElementById('modalApplyBtn');

let currentJobs = [...jobsData];
let displayedJobs = 6;
let currentJobId = null;

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    updateJobCount();
    setupEventListeners();
    animateElements();
    renderJobs();
});

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    jobSearchInput.addEventListener('input', filterJobs);
    locationFilter.addEventListener('change', filterJobs);
    departmentFilter.addEventListener('change', filterJobs);
    searchBtn.addEventListener('click', filterJobs);
    
    // Load more functionality
    loadMoreBtn.addEventListener('click', loadMoreJobs);
    
    // Modal apply button
    modalApplyBtn.addEventListener('click', applyForJob);
    
    // Enter key for search
    jobSearchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            filterJobs();
        }
    });
}

// Filter jobs based on search criteria
function filterJobs() {
    const searchTerm = jobSearchInput.value.toLowerCase();
    const location = locationFilter.value;
    const department = departmentFilter.value;
    
    currentJobs = jobsData.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm) ||
                            job.description.toLowerCase().includes(searchTerm) ||
                            job.tags.some(tag => tag.toLowerCase().includes(searchTerm));
        
        const matchesLocation = !location || job.location.includes(location);
        const matchesDepartment = !department || job.department === department;
        
        return matchesSearch && matchesLocation && matchesDepartment;
    });
    
    displayedJobs = 6;
    renderJobs();
    updateJobCount();
}

// Render job cards
function renderJobs() {
    const jobsToShow = currentJobs.slice(0, displayedJobs);
    
    jobCardsContainer.innerHTML = jobsToShow.map(job => `
        <div class="col-lg-6 col-xl-4 job-card fade-in" data-department="${job.department}" data-location="${job.location}">
            <div class="card h-100 border-0 shadow-sm hover-lift">
                <div class="card-body p-4">
                    <div class="d-flex align-items-start mb-3">
                        <div class="job-icon me-3">
                            <i class="${job.icon} text-primary"></i>
                        </div>
                        <div class="flex-grow-1">
                            <h5 class="card-title fw-bold mb-1">${job.title}</h5>
                            <p class="text-muted mb-2"><i class="fas fa-map-marker-alt me-1"></i>${job.location}</p>
                            <div class="job-tags mb-3">
                                ${job.tags.map(tag => `<span class="badge bg-primary me-1">${tag}</span>`).join('')}
                            </div>
                        </div>
                    </div>
                    <p class="card-text text-muted mb-3">${job.description}</p>
                    <div class="job-details mb-3">
                        <div class="row text-muted small">
                            <div class="col-6"><i class="fas fa-clock me-1"></i>${job.type}</div>
                            <div class="col-6"><i class="fas fa-dollar-sign me-1"></i>${job.salary}</div>
                        </div>
                    </div>
                    <div class="d-flex justify-content-between align-items-center">
                        <button class="btn btn-outline-primary btn-sm" onclick="showJobDetails(${job.id})">
                            <i class="fas fa-info-circle me-1"></i>Details
                        </button>
                        <button class="btn btn-primary btn-sm" onclick="applyForJob(${job.id})">
                            <i class="fas fa-paper-plane me-1"></i>Apply Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Show/hide load more button
    loadMoreBtn.style.display = displayedJobs >= currentJobs.length ? 'none' : 'block';
}

// Load more jobs
function loadMoreJobs() {
    displayedJobs += 6;
    renderJobs();
}

// Update job count
function updateJobCount() {
    jobCountElement.textContent = currentJobs.length;
}

// Show job details modal
function showJobDetails(jobId) {
    const job = jobsData.find(j => j.id === jobId);
    if (!job) return;
    
    currentJobId = jobId;
    modalJobTitle.textContent = job.title;
    
    modalJobContent.innerHTML = `
        <div class="row">
            <div class="col-md-8">
                <h6 class="text-primary mb-3">Job Description</h6>
                <p class="mb-4">${job.description}</p>
                
                <h6 class="text-primary mb-3">Requirements</h6>
                <ul class="mb-4">
                    ${job.requirements.map(req => `<li>${req}</li>`).join('')}
                </ul>
                
                <h6 class="text-primary mb-3">Responsibilities</h6>
                <ul class="mb-4">
                    ${job.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
                </ul>
            </div>
            <div class="col-md-4">
                <div class="card bg-light">
                    <div class="card-body">
                        <h6 class="text-primary mb-3">Job Details</h6>
                        <div class="mb-3">
                            <strong>Location:</strong><br>
                            <i class="fas fa-map-marker-alt me-1"></i>${job.location}
                        </div>
                        <div class="mb-3">
                            <strong>Department:</strong><br>
                            <i class="fas fa-building me-1"></i>${job.department}
                        </div>
                        <div class="mb-3">
                            <strong>Type:</strong><br>
                            <i class="fas fa-clock me-1"></i>${job.type}
                        </div>
                        <div class="mb-3">
                            <strong>Salary:</strong><br>
                            <i class="fas fa-dollar-sign me-1"></i>${job.salary}
                        </div>
                        <div class="mb-3">
                            <strong>Skills:</strong><br>
                            ${job.tags.map(tag => `<span class="badge bg-primary me-1 mb-1">${tag}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    jobDetailsModal.show();
}

// Apply for job
function applyForJob(jobId) {
    const job = jobsData.find(j => j.id === jobId);
    if (!job) return;
    
    // Close modal if open
    if (jobDetailsModal._element.classList.contains('show')) {
        jobDetailsModal.hide();
    }
    
    // Show success message
    showNotification(`Application submitted for ${job.title}! We'll get back to you soon.`, 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 100px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Animate elements on scroll
function animateElements() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Observe all job cards and benefit cards
    document.querySelectorAll('.job-card, .benefit-card').forEach(el => {
        observer.observe(el);
    });
} 
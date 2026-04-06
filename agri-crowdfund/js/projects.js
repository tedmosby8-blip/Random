// Sample agricultural crowdfunding projects data
const projectsData = [
    {
        id: 1,
        title: "Organic Vegetable Farm Expansion",
        category: "organic",
        categoryName: "Organic Farming",
        icon: "🥬",
        description: "Help us expand our certified organic vegetable farm to serve more local communities with fresh, pesticide-free produce.",
        fullDescription: "Our family-owned organic farm has been serving the local community for over 10 years. With your support, we plan to expand our cultivation area by 5 acres, install a modern irrigation system, and build a new greenhouse for year-round production. This expansion will allow us to double our output and provide fresh organic vegetables to 500+ families in our region.",
        goal: 50000,
        raised: 32500,
        backers: 145,
        daysLeft: 28,
        rewards: [
            { amount: 25, description: "Fresh vegetable box (monthly for 3 months)" },
            { amount: 100, description: "Farm tour + harvest experience for 4 people" },
            { amount: 500, description: "Adopt a plot - personalized farming experience" },
            { amount: 1000, description: "Lifetime 10% discount on all farm products" }
        ]
    },
    {
        id: 2,
        title: "Smart Irrigation System for Small Farms",
        category: "technology",
        categoryName: "Agri-Tech",
        icon: "💧",
        description: "Developing an affordable IoT-based smart irrigation system to help small-scale farmers optimize water usage.",
        fullDescription: "Water scarcity is a major challenge for small-scale farmers. Our team has developed a cost-effective smart irrigation system that uses soil moisture sensors, weather data, and AI algorithms to optimize water usage. This system can reduce water consumption by up to 40% while improving crop yields. We need funding to manufacture the first 100 units and distribute them to farmers in drought-prone areas.",
        goal: 75000,
        raised: 58000,
        backers: 230,
        daysLeft: 15,
        rewards: [
            { amount: 50, description: "Early bird - Smart sensor kit" },
            { amount: 200, description: "Complete irrigation system for small plots" },
            { amount: 1000, description: "System installation + 1 year support" },
            { amount: 5000, description: "Bulk order for farmer cooperatives" }
        ]
    },
    {
        id: 3,
        title: "Sustainable Poultry Farm Initiative",
        category: "livestock",
        categoryName: "Livestock",
        icon: "🐔",
        description: "Building a humane, free-range poultry farm that prioritizes animal welfare and sustainable practices.",
        fullDescription: "We're creating a model poultry farm that demonstrates how livestock can be raised ethically and sustainably. Our facility will house 2,000 free-range chickens in mobile coops that rotate through pastures, naturally fertilizing the land. The project includes solar-powered facilities, rainwater harvesting, and a processing unit that meets the highest welfare standards.",
        goal: 120000,
        raised: 45000,
        backers: 98,
        daysLeft: 42,
        rewards: [
            { amount: 30, description: "Dozen free-range eggs (monthly for 2 months)" },
            { amount: 150, description: "Whole chicken + farm visit" },
            { amount: 500, description: "Name a chicken coop + lifetime egg discount" },
            { amount: 2000, description: "Investor partnership - profit sharing" }
        ]
    },
    {
        id: 4,
        title: "Urban Rooftop Garden Network",
        category: "sustainable",
        categoryName: "Sustainable",
        icon: "🏙️",
        description: "Creating a network of rooftop gardens in urban areas to promote local food production and green spaces.",
        fullDescription: "Urban food deserts are a reality in many cities. Our project transforms unused rooftop spaces into productive gardens, creating local food sources, reducing urban heat islands, and building community. We've identified 20 rooftops in downtown areas ready for conversion. Your support will help us build the first 5 gardens, complete with composting systems, rainwater collection, and educational programs.",
        goal: 80000,
        raised: 67500,
        backers: 312,
        daysLeft: 21,
        rewards: [
            { amount: 25, description: "Harvest share from community garden" },
            { amount: 100, description: "Garden workshop + seed starter kit" },
            { amount: 500, description: "Adopt a garden bed for 1 year" },
            { amount: 2000, description: "Corporate sponsorship recognition" }
        ]
    },
    {
        id: 5,
        title: "Regenerative Agriculture Training Center",
        category: "sustainable",
        categoryName: "Sustainable",
        icon: "🌾",
        description: "Establishing a training center to teach regenerative farming practices to the next generation of farmers.",
        fullDescription: "Regenerative agriculture is key to reversing climate change and restoring soil health. Our training center will offer hands-on courses in cover cropping, no-till farming, agroforestry, and holistic land management. The facility includes demonstration plots, a classroom, and accommodation for students. We aim to train 500 farmers in the first 3 years.",
        goal: 150000,
        raised: 89000,
        backers: 178,
        daysLeft: 35,
        rewards: [
            { amount: 50, description: "Online course access" },
            { amount: 250, description: "Weekend workshop + materials" },
            { amount: 1000, description: "Full certification course scholarship" },
            { amount: 5000, description: "Name a training plot + lifetime membership" }
        ]
    },
    {
        id: 6,
        title: "AI-Powered Crop Disease Detection",
        category: "technology",
        categoryName: "Agri-Tech",
        icon: "🤖",
        description: "Mobile app that uses AI to identify crop diseases early, helping farmers save their harvests.",
        fullDescription: "Crop diseases cause billions in losses annually, especially for smallholder farmers who lack access to expert diagnosis. Our mobile app uses computer vision and machine learning to identify diseases from photos with 95% accuracy. Farmers receive instant diagnosis and treatment recommendations in their local language. We need funding to expand our database to cover 100+ crops and launch in 5 new countries.",
        goal: 100000,
        raised: 78000,
        backers: 267,
        daysLeft: 18,
        rewards: [
            { amount: 20, description: "Premium app subscription (1 year)" },
            { amount: 100, description: "Lifetime premium + priority support" },
            { amount: 500, description: "Custom integration for cooperatives" },
            { amount: 2500, description: "White-label solution for organizations" }
        ]
    },
    {
        id: 7,
        title: "Heritage Seed Preservation Project",
        category: "organic",
        categoryName: "Organic Farming",
        icon: "🌱",
        description: "Preserving heirloom and heritage seed varieties to maintain biodiversity in our food system.",
        fullDescription: "Industrial agriculture has led to a dramatic loss of crop diversity. Our seed bank preserves over 500 varieties of heritage vegetables, grains, and fruits. We're expanding our facilities to include a proper storage vault, germination lab, and educational center. Each variety represents centuries of agricultural knowledge and genetic diversity crucial for food security.",
        goal: 60000,
        raised: 41000,
        backers: 189,
        daysLeft: 25,
        rewards: [
            { amount: 15, description: "Heirloom seed packet collection" },
            { amount: 75, description: "Seasonal seed subscription box" },
            { amount: 300, description: "Seed saving workshop + starter kit" },
            { amount: 1000, description: "Adopt a variety + naming rights" }
        ]
    },
    {
        id: 8,
        title: "Grass-Fed Beef Cooperative",
        category: "livestock",
        categoryName: "Livestock",
        icon: "🐄",
        description: "Farmer-owned cooperative producing premium grass-fed beef using rotational grazing methods.",
        fullDescription: "Five families have joined forces to create a grass-fed beef cooperative that benefits both farmers and consumers. Our cattle graze on diverse pastures using managed rotational grazing, which improves soil health and sequesters carbon. We're seeking funding to build processing facilities, obtain certifications, and establish direct-to-consumer distribution channels.",
        goal: 200000,
        raised: 125000,
        backers: 156,
        daysLeft: 48,
        rewards: [
            { amount: 100, description: "Beef bundle (10 lbs assorted cuts)" },
            { amount: 500, description: "Quarter cow share + freezer guide" },
            { amount: 1500, description: "Half cow share + processing priority" },
            { amount: 5000, description: "Cooperative membership + profit share" }
        ]
    }
];

// Function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Function to calculate percentage
function calculatePercentage(raised, goal) {
    return Math.min((raised / goal) * 100, 100);
}

// Function to create project card HTML
function createProjectCard(project) {
    const percentage = calculatePercentage(project.raised, project.goal);
    
    return `
        <div class="project-card" data-id="${project.id}" data-category="${project.category}">
            <div class="project-image">${project.icon}</div>
            <div class="project-content">
                <span class="project-category">${project.categoryName}</span>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-stats">
                    <div class="project-stat">
                        <span class="project-stat-value">${formatCurrency(project.raised)}</span>
                        <span class="project-stat-label">Raised</span>
                    </div>
                    <div class="project-stat">
                        <span class="project-stat-value">${calculatePercentage(project.raised, project.goal).toFixed(0)}%</span>
                        <span class="project-stat-label">Funded</span>
                    </div>
                    <div class="project-stat">
                        <span class="project-stat-value">${project.backers}</span>
                        <span class="project-stat-label">Backers</span>
                    </div>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${percentage}%"></div>
                </div>
                <div class="project-footer">
                    <span class="backers-count">${project.backers} backers</span>
                    <span class="days-left">${project.daysLeft} days left</span>
                </div>
            </div>
        </div>
    `;
}

// Function to render projects
function renderProjects(filter = 'all') {
    const projectsGrid = document.getElementById('projectsGrid');
    
    if (!projectsGrid) return;
    
    const filteredProjects = filter === 'all' 
        ? projectsData 
        : projectsData.filter(project => project.category === filter);
    
    projectsGrid.innerHTML = filteredProjects.map(createProjectCard).join('');
    
    // Add click event listeners to project cards
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
            const projectId = parseInt(card.dataset.id);
            openProjectModal(projectId);
        });
    });
}

// Function to open project modal
function openProjectModal(projectId) {
    const project = projectsData.find(p => p.id === projectId);
    if (!project) return;
    
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');
    const percentage = calculatePercentage(project.raised, project.goal);
    
    modalBody.innerHTML = `
        <div class="modal-project-image">${project.icon}</div>
        <h2 class="modal-project-title">${project.title}</h2>
        <span class="project-category">${project.categoryName}</span>
        <p class="modal-project-description">${project.fullDescription}</p>
        
        <div class="modal-project-details">
            <div class="modal-detail">
                <span class="modal-detail-value">${formatCurrency(project.raised)}</span>
                <span class="modal-detail-label">Raised of ${formatCurrency(project.goal)} goal</span>
            </div>
            <div class="modal-detail">
                <span class="modal-detail-value">${percentage.toFixed(0)}%</span>
                <span class="modal-detail-label">Funded</span>
            </div>
            <div class="modal-detail">
                <span class="modal-detail-value">${project.backers}</span>
                <span class="modal-detail-label">Backers</span>
            </div>
        </div>
        
        <div class="progress-bar" style="height: 12px; margin-bottom: 30px;">
            <div class="progress-fill" style="width: ${percentage}%"></div>
        </div>
        
        <h3 style="margin-bottom: 20px; font-size: 24px;">Rewards</h3>
        <div style="display: grid; gap: 15px; margin-bottom: 30px;">
            ${project.rewards.map(reward => `
                <div style="display: flex; justify-content: space-between; padding: 15px; background: var(--bg-off-white); border-radius: 8px; align-items: center;">
                    <span style="font-weight: 500;">${reward.description}</span>
                    <span style="font-weight: 700; color: var(--primary-color);">${formatCurrency(reward.amount)}</span>
                </div>
            `).join('')}
        </div>
        
        <button class="btn btn-primary btn-large modal-back-btn" onclick="alert('Thank you for your interest! Payment integration would go here.')">Back This Project</button>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Function to close modal
function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Render initial projects
    renderProjects();
    
    // Filter button functionality
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            // Render filtered projects
            const filter = button.dataset.filter;
            renderProjects(filter);
        });
    });
    
    // Modal close functionality
    const modalClose = document.getElementById('modalClose');
    const modal = document.getElementById('projectModal');
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Animate hero stats on scroll
    const animateStats = () => {
        const statNumbers = document.querySelectorAll('.stat-number');
        statNumbers.forEach(stat => {
            const target = parseInt(stat.dataset.target);
            const increment = target / 50;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    stat.textContent = Math.ceil(current).toLocaleString();
                    setTimeout(updateCounter, 30);
                } else {
                    stat.textContent = target.toLocaleString();
                }
            };
            
            updateCounter();
        });
    };
    
    // Trigger stats animation when hero section is visible
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        animateStats();
    }
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
        });
    }
    
    // Navigation buttons
    const loginBtn = document.getElementById('loginBtn');
    const signupBtn = document.getElementById('signupBtn');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            alert('Login functionality would be implemented here.');
        });
    }
    
    if (signupBtn) {
        signupBtn.addEventListener('click', () => {
            alert('Sign up functionality would be implemented here.');
        });
    }
    
    // Hero buttons
    const exploreProjects = document.getElementById('exploreProjects');
    const startProject = document.getElementById('startProject');
    
    if (exploreProjects) {
        exploreProjects.addEventListener('click', () => {
            document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    if (startProject) {
        startProject.addEventListener('click', () => {
            alert('Start a project feature would open a project creation form.');
        });
    }
    
    // View all projects button
    const viewAllProjects = document.getElementById('viewAllProjects');
    if (viewAllProjects) {
        viewAllProjects.addEventListener('click', () => {
            // In a real app, this would navigate to a full projects page
            alert('This would navigate to a full projects listing page.');
        });
    }
});

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { projectsData, renderProjects, openProjectModal };
}

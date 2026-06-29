
// NAVIGATION
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});


// PROJECTS
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing projects...');
    
    const projectCards = document.querySelectorAll('.project-card');
    const featuredProjects = {
        'cyberpsycho': document.getElementById('project-cyberpsycho'),
        'gunja': document.getElementById('project-gunja'),
        'hells-horizon': document.getElementById('project-hells-horizon')
    };

    console.log('Project Cards found:', projectCards.length);
    console.log('Featured Projects:', featuredProjects);

    // Project Switching 
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            const projectId = this.dataset.project;
            console.log('Clicked project:', projectId);

            Object.values(featuredProjects).forEach(project => {
                if (project) {
                    project.style.display = 'none';
                    project.classList.remove('active');
                }
            });

            
            const selectedProject = featuredProjects[projectId];
            if (selectedProject) {
                selectedProject.style.display = 'block';
                // Force reflow
                void selectedProject.offsetWidth;
                selectedProject.classList.add('active');

               
                setTimeout(() => {
                    selectedProject.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            } else {
                console.log('Project not found:', projectId);
            }
        });
    });

    // Default Project on Load 
    const defaultProject = featuredProjects['cyberpsycho'];
    if (defaultProject) {
        defaultProject.style.display = 'block';
        setTimeout(() => {
            defaultProject.classList.add('active');
        }, 100);
    }

    // VIDEOS 
    document.querySelectorAll('video').forEach(video => {
        video.play().catch(() => {});
    });

    // SOCIAL LINKS 
    document.querySelectorAll('.social-link').forEach(link => {
        link.addEventListener('click', function(e) {
            console.log(`Opening: ${this.textContent}`);
        });
    });

    console.log('Portfolio initialized successfully!');
});
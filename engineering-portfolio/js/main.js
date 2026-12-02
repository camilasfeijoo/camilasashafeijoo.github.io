
// ==================================================
// PROJECT DATABASE
// Edit this array to add projects or update their descriptions.
// ==================================================

const projects = [

    // 01 — UNDERWATER ROBOTIC LOCALIZATION

    {
        title: 'Underwater Robotic Localization',
        short: '6-DoF / PnP',
        type: 'Thesis research · In progress',

        categories: ['robotics', 'ai'],

        summary: 'Multi-camera underwater localization, perception robustness, and learning-based reliability estimation.',

        tools: 'Python · OpenCV · MuJoCo · AprilTag',

        approach: 'Estimate tag pose from camera images, transform observations into a common coordinate frame, fuse estimates and investigate temporal tracking.',

        result: 'Preliminary simulation experiments only. Physical underwater validation is not yet established.',
        image: 'assets/images/underwater/cover.png',
        
        link: 'projects/underwater-localization.html',
    },


    // 02 — AUTONOMOUS MOBILE ROBOT NAVIGATION

    {
        title: 'Autonomous Mobile Robot Navigation',
        short: 'ROS 2 / SLAM',
        type: 'ZHAW · Research internship',

        categories: ['robotics', 'control'],

        summary: 'Autonomous navigation pipeline for a Clearpath Dingo-O mobile robot.',

        tools: 'ROS 2 Jazzy · LiDAR · SLAM · A*',

        approach: 'Integrated mapping, localization, obstacle inflation and path planning. Developed real-time costmap visualization and debugging tools.',

        result: 'Conducted physical robot experiments and parameter tuning. Quantitative results to be added when verified and approved for sharing.',

        image: "assets/images/zhaw/robot.png",

        link: "projects/zhaw-navigation.html"
    },


    // 03 — LEARNING-BASED ROBOTIC MANIPULATION

    {
title: 'Learning-Based Robotic Manipulation',

type: 'TUM · Research Internship',

summary: 'Development of robotic manipulation experimentation workflows, integrating teleoperation, demonstration data collection, and vision-language-action model fine-tuning.',

tools: 'Python · LeRobot · Hugging Face · VLA · Imitation Learning · Teleoperation',

        approach: 'Integrated teleoperation for dataset collection, developed debugging and data-cleanup scripts, and contributed to training and evaluation of VLA models.',

        result: 'Supported reproducible research workflows. Research assets and results will be added only with permission.',

        image: 'assets/images/tum/cover.jpg',
link: 'projects/tum-manipulation.html',
    },


    // 04 — DEEP LEARNING FOR GRASP PREDICTION

    {
        title: 'Vision-Based Robotic Grasp Prediction',

        type: 'APS360 · Applied Deep Learning',

        summary: 'Depth-based robotic grasp prediction using a custom encoder-decoder CNN, achieving 75.62% preliminary validation success on unseen objects.',

        tools: 'Python · PyTorch · CNN · Computer Vision · Robotic Manipulation',

        approach: 'Integrated teleoperation for dataset collection, developed debugging and data-cleanup scripts, and contributed to training and evaluation of VLA models.',

        result: 'Supported reproducible research workflows. Research assets and results will be added only with permission.',

        image: 'assets/images/grasp/cover.png',
        link: 'projects/grasp-prediction.html', 
    },


    // 05 — REAL-TIME CARD DETECTION

    {
title: 'Autonomous Robotic Memory Game',

type: 'MIE438 · Embedded Systems',

summary: 'AI-powered robotic memory game integrating learned visual perception, embedded decision-making and physical actuation, achieving 84.7% card detection under game-like conditions.',

tools: 'Python · YOLO · OpenCV · ESP32 · Bluetooth · Embedded Systems',

image: 'assets/images/memory-game/cover.png',

link: 'projects/memory-game.html',
    }
];


// ==================================================
// HTML ELEMENTS
// ==================================================

const grid = document.querySelector('#project-grid');
const dialog = document.querySelector('#detail');


// ==================================================
// RENDER PROJECT CARDS
// ==================================================

function render(filter = 'all') {

    grid.replaceChildren();

    projects.forEach((p, i) => {

        // Skip projects outside the selected category

        if (filter !== 'all' && !p.categories.includes(filter)) {
            return;
        }


        // Create project card

        const article = document.createElement('article');

        article.className = 'project';


        // Project card HTML

        article.innerHTML = `

            <div class="cover">
                ${p.image ? `
                    <img src="${p.image}"
                        alt="${p.title}"
                        class="project-image">
                ` : `
                    <b>${p.short}</b>
                    <small>Project image placeholder</small>
                `}
            </div>

            <h3>${p.title}</h3>

            <p class="eyebrow">${p.type}</p>

            <p>${p.summary}</p>

            <div class="tags">
                ${p.tools}
            </div>

            <button type="button">
                View project ↗
            </button>

        `;


        // Open project details when clicked

        article.querySelector('button').addEventListener('click', () => {
            if (p.link) {
                window.location.href = p.link;
            } else {
                openProject(i);
            }
        });


        // Add project card to the grid

        grid.append(article);

    });

}


// ==================================================
// PROJECT DETAILS DIALOG
// ==================================================

function openProject(i) {

    const p = projects[i];

    document.querySelector('#detail-content').innerHTML = `

        <p class="eyebrow">${p.type}</p>

        <h2>${p.title}</h2>

        <p>${p.summary}</p>


        <h3>Technical approach</h3>

        <p>${p.approach}</p>


        <h3>Results and validation</h3>

        <p>${p.result}</p>


        <h3>Tools</h3>

        <p>${p.tools}</p>

    `;

    dialog.showModal();

}


// Close project details

document.querySelector('#close').addEventListener('click', () => {

    dialog.close();

});


// ==================================================
// PROJECT CATEGORY FILTERS
// ==================================================

document.querySelectorAll('[data-filter]').forEach(b => {

    b.addEventListener('click', () => {

        // Update active filter button

        document.querySelectorAll('[data-filter]').forEach(x => {

            x.setAttribute('aria-pressed', String(x === b));

        });


        // Render projects belonging to selected category

        render(b.dataset.filter);

    });

});


// ==================================================
// MOBILE NAVIGATION MENU
// ==================================================

const menu = document.querySelector('#menu');
const links = document.querySelector('#links');


// Toggle mobile menu

menu.addEventListener('click', () => {

    const open = links.classList.toggle('open');

    menu.setAttribute('aria-expanded', String(open));

});


// Close mobile menu when a navigation link is clicked

links.querySelectorAll('a').forEach(a => {

    a.addEventListener('click', () => {

        links.classList.remove('open');

        menu.setAttribute('aria-expanded', 'false');

    });

});


// ==================================================
// AUTOMATIC FOOTER YEAR
// ==================================================

document.querySelector('#year').textContent = new Date().getFullYear();


// ==================================================
// INITIAL PAGE RENDER
// ==================================================

render();

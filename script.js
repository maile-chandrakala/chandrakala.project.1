// Global Variables
let currentStep = 1;

// Show/Hide Sections - Only one section visible at a time
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        targetSection.style.display = 'block';
    }
}

// Show specific step in multi-step form
function showStep(step) {
    const formSteps = document.querySelectorAll('.form-step');
    formSteps.forEach((stepDiv, index) => {
        stepDiv.style.display = (index + 1 === step) ? 'block' : 'none';
        stepDiv.classList.toggle('active', index + 1 === step);
    });
    
    // Update progress bar
    const progressSteps = document.querySelectorAll('.progress-step');
    progressSteps.forEach((progressStep, index) => {
        progressStep.classList.toggle('active', index < step);
    });
    
    // Show/hide navigation buttons
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const submitBtn = document.querySelector('.submit-btn');
    
    if (prevBtn) prevBtn.style.display = step > 1 ? 'inline-block' : 'none';
    if (nextBtn) nextBtn.style.display = step < 4 ? 'inline-block' : 'none';
    if (submitBtn) submitBtn.style.display = step === 3 ? 'inline-block' : 'none';
    
    // Update review section if on step 3
    if (step === 3) {
        updateReviewSection();
    }
}

// Update review section with form data
function updateReviewSection() {
    // Personal details
    document.getElementById('review-name').textContent = document.getElementById('fullName').value || '-';
    document.getElementById('review-email').textContent = document.getElementById('email').value || '-';
    document.getElementById('review-phone').textContent = document.getElementById('phone').value || '-';
    
    // Skills
    const selectedSkills = Array.from(document.querySelectorAll('input[name="skills"]:checked'))
        .map(input => input.value);
    const skillsContainer = document.getElementById('review-skills');
    skillsContainer.innerHTML = '';
    
    if (selectedSkills.length > 0) {
        selectedSkills.forEach(skill => {
            const skillTag = document.createElement('span');
            skillTag.className = 'skill-tag';
            skillTag.textContent = skill;
            skillTag.style.cssText = 'background: #667eea; color: white; padding: 4px 8px; margin: 2px; border-radius: 12px; font-size: 12px; display: inline-block;';
            skillsContainer.appendChild(skillTag);
        });
    } else {
        skillsContainer.textContent = 'No skills selected';
    }
    
    // Resume filename
    const resumeFile = document.getElementById('resume').files[0];
    document.getElementById('review-resume').textContent = resumeFile ? resumeFile.name : 'No file uploaded';
}

// Validation functions
function validateStep(step) {
    let isValid = true;
    
    if (step === 1) {
        // Validate personal details
        const name = document.getElementById('fullName');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        
        if (!name.value.trim()) {
            showError(name, 'Full name is required');
            isValid = false;
        } else {
            clearError(name);
        }
        
        if (!email.value.trim()) {
            showError(email, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            showError(email, 'Please enter a valid email address');
            isValid = false;
        } else {
            clearError(email);
        }
        
        if (!phone.value.trim()) {
            showError(phone, 'Phone number is required');
            isValid = false;
        } else {
            clearError(phone);
        }
    }
    
    if (step === 2) {
        // Validate skills and resume
        const skillInputs = document.querySelectorAll('input[name="skills"]:checked');
        const resumeInput = document.getElementById('resume');
        
        if (skillInputs.length === 0) {
            const skillsContainer = document.querySelector('.skills-grid').parentNode;
            const errorElement = skillsContainer.querySelector('.error-message');
            if (errorElement) {
                errorElement.textContent = 'Please select at least one skill';
                errorElement.style.color = '#ff6b6b';
            }
            isValid = false;
        } else {
            const skillsContainer = document.querySelector('.skills-grid').parentNode;
            const errorElement = skillsContainer.querySelector('.error-message');
            if (errorElement) {
                errorElement.textContent = '';
            }
        }
        
        if (!resumeInput.files.length) {
            showError(resumeInput, 'Please upload your resume');
            isValid = false;
        } else {
            clearError(resumeInput);
        }
    }
    
    return isValid;
}

function validateEmployerForm() {
    let isValid = true;
    const jobTitle = document.getElementById('jobTitle');
    const companyName = document.getElementById('companyName');
    const jobDescription = document.getElementById('jobDescription');
    
    if (!jobTitle.value.trim()) {
        showError(jobTitle, 'Job title is required');
        isValid = false;
    } else {
        clearError(jobTitle);
    }
    
    if (!companyName.value.trim()) {
        showError(companyName, 'Company name is required');
        isValid = false;
    } else {
        clearError(companyName);
    }
    
    if (!jobDescription.value.trim()) {
        showError(jobDescription, 'Job description is required');
        isValid = false;
    } else {
        clearError(jobDescription);
    }
    
    return isValid;
}

function showError(input, message) {
    const errorElement = input.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.color = '#ff6b6b';
    }
    input.style.borderColor = '#ff6b6b';
}

function clearError(input) {
    const errorElement = input.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.textContent = '';
    }
    input.style.borderColor = '#e0e0e0';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Initialize all event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Show role selection by default
    showSection('role-selection');
    
    // Navigation event listeners - only Home and About work
    const homeBtn = document.getElementById('home-tab');
    const aboutBtn = document.getElementById('about-tab');
    
    if (homeBtn) {
        homeBtn.addEventListener('click', function() {
            showSection('role-selection');
        });
    }
    
    if (aboutBtn) {
        aboutBtn.addEventListener('click', function() {
            showSection('about');
        });
    }
    
    // 1. Candidate and Employer button event listeners
    const candidateBtn = document.getElementById('candidate-btn');
    const employerBtn = document.getElementById('employer-btn');
    
    if (candidateBtn) {
        candidateBtn.addEventListener('click', function() {
            showSection('apply-job');
            currentStep = 1;
            showStep(1);
        });
    }
    
    if (employerBtn) {
        employerBtn.addEventListener('click', function() {
            showSection('post-job');
        });
    }
    
    // Resume upload success message and filename display
    const resumeInput = document.getElementById('resume');
    if (resumeInput) {
        resumeInput.addEventListener('change', function() {
            const uploadSuccess = document.getElementById('upload-success');
            const filenameDisplay = document.getElementById('filename-display');
            const filenameText = document.getElementById('filename-text');
            
            if (this.files.length > 0) {
                // Show success message
                if (uploadSuccess) {
                    uploadSuccess.style.display = 'block';
                }
                // Show filename
                if (filenameDisplay && filenameText) {
                    filenameText.textContent = this.files[0].name;
                    filenameDisplay.style.display = 'block';
                }
            } else {
                // Hide both messages when no file selected
                if (uploadSuccess) {
                    uploadSuccess.style.display = 'none';
                }
                if (filenameDisplay) {
                    filenameDisplay.style.display = 'none';
                }
            }
        });
    }
    
    // 2. Multi-step form Next/Back/Submit buttons
    const nextBtns = document.querySelectorAll('.next-btn');
    const prevBtns = document.querySelectorAll('.prev-btn');
    const submitBtn = document.querySelector('.submit-btn');
    
    nextBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            if (validateStep(currentStep)) {
                if (currentStep < 4) {
                    currentStep++;
                    showStep(currentStep);
                }
            }
        });
    });
    
    prevBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            if (currentStep > 1) {
                currentStep--;
                showStep(currentStep);
            }
        });
    });
    
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showStep(4); // Show thank you step
        });
    }
    
    // 3. Employer form Post Job and Reset buttons
    const postJobForm = document.getElementById('post-job-form');
    
    if (postJobForm) {
        postJobForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateEmployerForm()) {
                alert('Job posted successfully!');
                postJobForm.reset();
                // Clear all error messages
                const errorElements = postJobForm.querySelectorAll('.error-message');
                errorElements.forEach(error => error.textContent = '');
                const inputs = postJobForm.querySelectorAll('input, textarea');
                inputs.forEach(input => input.style.borderColor = '#e0e0e0');
            }
        });
    }
    
    // Reset button
    const resetBtn = document.querySelector('.reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (postJobForm) {
                postJobForm.reset();
                // Clear all error messages
                const errorElements = postJobForm.querySelectorAll('.error-message');
                errorElements.forEach(error => error.textContent = '');
                const inputs = postJobForm.querySelectorAll('input, textarea');
                inputs.forEach(input => input.style.borderColor = '#e0e0e0');
            }
        });
    }
    
    // 4. Back to Home buttons
    const backHomeBtns = document.querySelectorAll('.back-home-btn');
    backHomeBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            showSection('role-selection');
            
            // Reset candidate form completely
            currentStep = 1;
            const candidateForm = document.getElementById('multi-step-form');
            if (candidateForm) {
                candidateForm.reset();
                // Clear all error messages
                const errorElements = candidateForm.querySelectorAll('.error-message');
                errorElements.forEach(error => error.textContent = '');
                // Reset input borders
                const inputs = candidateForm.querySelectorAll('input, textarea');
                inputs.forEach(input => input.style.borderColor = '#e0e0e0');
                
                // Hide resume upload success message and filename
                const uploadSuccess = document.getElementById('upload-success');
                const filenameDisplay = document.getElementById('filename-display');
                if (uploadSuccess) uploadSuccess.style.display = 'none';
                if (filenameDisplay) filenameDisplay.style.display = 'none';
                
                // Reset form steps to first step
                showStep(1);
            }
            
            // Reset employer form completely
            const employerForm = document.getElementById('post-job-form');
            if (employerForm) {
                employerForm.reset();
                // Clear all error messages
                const errorElements = employerForm.querySelectorAll('.error-message');
                errorElements.forEach(error => error.textContent = '');
                // Reset input borders
                const inputs = employerForm.querySelectorAll('input, textarea');
                inputs.forEach(input => input.style.borderColor = '#e0e0e0');
            }
        });
    });
    
    // Initialize first step
    showStep(1);
});




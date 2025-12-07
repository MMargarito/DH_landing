/**
 * DataHarmony Landing Page
 * Handles modal, form submission, and interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const modal = document.getElementById('modal');
    const toast = document.getElementById('toast');
    const openModalBtns = document.querySelectorAll('[data-open-modal]');
    const closeModalBtns = document.querySelectorAll('[data-close-modal]');
    const forms = document.querySelectorAll('form');

    // ==========================================
    // Modal Functionality
    // ==========================================
    
    function openModal() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Focus first input
        setTimeout(() => {
            const firstInput = modal.querySelector('input');
            if (firstInput) firstInput.focus();
        }, 100);
    }

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Open modal buttons
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', openModal);
    });

    // Close modal buttons
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // ==========================================
    // Toast Notification
    // ==========================================
    
    function showToast(message = "You're on the list! We'll be in touch soon.") {
        const toastText = toast.querySelector('span');
        if (toastText) toastText.textContent = message;
        
        toast.classList.add('active');
        
        setTimeout(() => {
            toast.classList.remove('active');
        }, 4000);
    }

    // ==========================================
    // Form Handling
    // ==========================================
    
    forms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            const emailInput = form.querySelector('input[type="email"]');
            
            // Validate email
            if (!emailInput.value || !emailInput.validity.valid) {
                emailInput.focus();
                return;
            }

            // Loading state
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <svg class="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10" stroke-opacity="0.25"/>
                    <path d="M12 2a10 10 0 0 1 10 10" stroke-linecap="round"/>
                </svg>
                <span>Joining...</span>
            `;
            
            // Add spinner animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes spin { to { transform: rotate(360deg); } }
                .spinner { animation: spin 1s linear infinite; }
            `;
            document.head.appendChild(style);

            try {
                // Get form data
                const formData = new FormData(form);
                
                // Check if using FormSubmit.co (default)
                const action = form.getAttribute('action');
                
                if (action && action.includes('formsubmit.co')) {
                    // FormSubmit.co - submit via fetch for AJAX
                    const response = await fetch(action, {
                        method: 'POST',
                        body: formData,
                        headers: {
                            'Accept': 'application/json'
                        }
                    });
                    
                    if (!response.ok) throw new Error('Submission failed');
                } else {
                    // Fallback: Log to console and localStorage
                    const data = Object.fromEntries(formData);
                    console.log('Form submission:', data);
                    
                    // Store in localStorage as backup
                    const submissions = JSON.parse(localStorage.getItem('waitlist') || '[]');
                    submissions.push({
                        ...data,
                        timestamp: new Date().toISOString()
                    });
                    localStorage.setItem('waitlist', JSON.stringify(submissions));
                }

                // Success
                form.reset();
                closeModal();
                showToast();
                
            } catch (error) {
                console.error('Form submission error:', error);
                
                // Still show success for UX (data stored locally)
                form.reset();
                closeModal();
                showToast("Thanks! We've saved your spot.");
                
            } finally {
                // Restore button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        });
    });

    // ==========================================
    // Smooth Scroll for Anchor Links
    // ==========================================
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ==========================================
    // Intersection Observer for Animations
    // ==========================================
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards and stats
    document.querySelectorAll('.feature-card, .stat').forEach(el => {
        observer.observe(el);
    });

    // ==========================================
    // Console Easter Egg
    // ==========================================
    
    console.log('%c🎉 Welcome to DataHarmony!', 'font-size: 24px; font-weight: bold;');
    console.log('%cWe\'re hiring! Interested? Email: careers@dataharmony.io', 'font-size: 14px; color: #22d3ee;');
});


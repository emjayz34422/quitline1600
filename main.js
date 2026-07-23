// JavaScript for Quitline 1600 Landing Page

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. Sticky Header Scroll Effect
    // ==========================================================================
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // 2. Mobile Menu (Hamburger Menu)
    // ==========================================================================
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavOverlay = document.getElementById('mobile-nav-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    function toggleMenu() {
        hamburgerBtn.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        mobileNavOverlay.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    }

    function closeMenu() {
        hamburgerBtn.classList.remove('active');
        mobileMenu.classList.remove('active');
        mobileNavOverlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }

    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', toggleMenu);
    }
    
    if (mobileNavOverlay) {
        mobileNavOverlay.addEventListener('click', closeMenu);
    }

    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // ==========================================================================
    // 3. FAQ Accordion (Expand one item at a time)
    // ==========================================================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const content = item.querySelector('.faq-content');

        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all active items
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-content').style.maxHeight = null;
            });

            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });

    // ==========================================================================
    // 4. Self-Assessment Modal (Quiz)
    // ==========================================================================
    const assessmentOverlay = document.getElementById('assessment-overlay');
    const startQuizBtns = document.querySelectorAll('.start-quiz-btn');
    const closeQuizBtn = document.getElementById('close-quiz-btn');
    const modalSteps = document.querySelectorAll('.modal-step');
    const progressDots = document.querySelectorAll('.progress-dot');
    
    // Quiz state variables
    let currentStepIndex = 0;
    const answers = {
        frequency: '',
        motivation: '',
        history: ''
    };

    // Open Modal
    startQuizBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            resetQuiz();
            assessmentOverlay.classList.add('active');
            document.body.classList.add('no-scroll');
        });
    });

    // Close Modal
    function closeModal() {
        assessmentOverlay.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }
    
    if (closeQuizBtn) {
        closeQuizBtn.addEventListener('click', closeModal);
    }
    
    if (assessmentOverlay) {
        assessmentOverlay.addEventListener('click', (e) => {
            if (e.target === assessmentOverlay) {
                closeModal();
            }
        });
    }

    // Handle ESC key to close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && assessmentOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // Handle Option Clicks
    const optionBtns = document.querySelectorAll('.option-btn');
    optionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const step = btn.closest('.modal-step');
            const stepKey = step.dataset.stepKey;
            const answerValue = btn.dataset.value;
            
            answers[stepKey] = answerValue;
            
            // Mark selected option visual effect
            step.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            
            // Auto transition to next step after a tiny delay
            setTimeout(() => {
                goToNextStep();
            }, 300);
        });
    });

    function goToNextStep() {
        modalSteps[currentStepIndex].classList.remove('active');
        currentStepIndex++;

        if (currentStepIndex < modalSteps.length) {
            // Show next question step
            modalSteps[currentStepIndex].classList.add('active');
            updateProgressDots();
        } else {
            // Assessment completed, show results
            showResult();
        }
    }

    function updateProgressDots() {
        progressDots.forEach((dot, index) => {
            if (index === currentStepIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function showResult() {
        // Build result HTML based on answers
        const resultStep = document.getElementById('step-result');
        const resultIcon = resultStep.querySelector('.result-icon');
        const resultTitle = resultStep.querySelector('.result-title');
        const resultDesc = resultStep.querySelector('.result-desc');

        let messageTitle = 'คุณพร้อมที่จะเริ่มแล้ว!';
        let messageText = '';

        if (answers.motivation === 'family') {
            messageTitle = 'คุณพร้อมทำเพื่อคนที่คุณรักที่สุดแล้ว!';
            messageText = 'แรงบันดาลใจจากครอบครัวคือพลังที่ยิ่งใหญ่ที่สุดในการเลิกบุหรี่ การมีผู้เชี่ยวชาญจาก <strong>Quitline 1600</strong> คอยช่วยเหลือจะช่วยเพิ่มโอกาสเลิกบุหรี่สำเร็จถึง 3 เท่า เรามีแผนที่ปรับให้เข้ากับเวลาและความเครียดของคุณโดยเฉพาะ โทรหาเราวันนี้แบบฟรีๆ ได้เลยค่ะ';
        } else if (answers.motivation === 'health') {
            messageTitle = 'สุขภาพที่ดีขึ้นรอคุณอยู่ข้างหน้า!';
            messageText = 'การตัดสินใจเลิกบุหรี่เพื่อสุขภาพของตนเองจะช่วยฟื้นฟูร่างกายอย่างรวดเร็ว ปอดของคุณจะแข็งแรงขึ้น ความเครียดจะลดลงอย่างเป็นธรรมชาติด้วยการดูแลอย่างถูกวิธี <strong>Quitline 1600</strong> พร้อมเคียงข้างช่วยวางแผนการดูแลตนเองฟรี โทรหาเราได้เลยค่ะ';
        } else {
            messageTitle = 'เริ่มต้นก้าวแรกเพื่อการเปลี่ยนแปลงที่ดีกว่า!';
            messageText = 'การเลิกบุหรี่ช่วยประหยัดค่าใช้จ่ายได้ปีละหลายหมื่นบาท และช่วยคืนสุขภาพที่ดีให้คุณได้ทันที <strong>Quitline 1600</strong> ยินดีช่วยแนะนำขั้นตอนอย่างง่ายที่เข้ากับเวลาและชีวิตประจำวันของคุณฟรี ไม่มีค่าใช้จ่ายและเป็นความลับสูงสุด โทรปรึกษาเราวันนี้เลยค่ะ';
        }

        resultTitle.textContent = messageTitle;
        resultDesc.innerHTML = messageText;

        // Show the result block
        resultStep.classList.add('active');
        
        // Hide the progress bar container
        const progressContainer = document.querySelector('.modal-progress');
        if (progressContainer) {
            progressContainer.style.display = 'none';
        }
    }

    function resetQuiz() {
        currentStepIndex = 0;
        answers.frequency = '';
        answers.motivation = '';
        answers.history = '';
        
        // Show first step, hide others
        modalSteps.forEach((step, idx) => {
            if (idx === 0) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });

        // Reset option buttons classes
        optionBtns.forEach(btn => btn.classList.remove('selected'));

        // Reset progress bar container
        const progressContainer = document.querySelector('.modal-progress');
        if (progressContainer) {
            progressContainer.style.display = 'flex';
        }
        updateProgressDots();
    }
});

document.addEventListener('DOMContentLoaded', function() {
    
    // 1. Preloader Screen Fade Out
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                preloader.style.opacity = '0';
                preloader.style.visibility = 'hidden';
            }, 600);
        });
    }

    // 2. Sticky Transparent Header
    const navbar = document.querySelector('.navbar-custom');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // 3. Initialize Swiper Sliders (Checks if Swiper is loaded)
    if (typeof Swiper !== 'undefined') {
        
        // Hero background cross-fade slider
        const heroSwiper = new Swiper('.hero-swiper', {
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            loop: true,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            speed: 1500
        });

        // Fleet Showcase slider
        const fleetSwiper = new Swiper('.fleet-swiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            pagination: {
                el: '.fleet-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.fleet-next',
                prevEl: '.fleet-prev',
            },
            breakpoints: {
                640: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 30,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                },
            }
        });

        // Testimonial / Customer Experience slider
        const testimonialSwiper = new Swiper('.testimonial-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: {
                delay: 6000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.testimonial-pagination',
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                    spaceBetween: 30,
                }
            }
        });
    }

    // 4. Counter Statistics (Scroll Triggered)
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length > 0) {
        const runCounter = (el) => {
            const target = parseInt(el.getAttribute('data-target'), 10);
            const countTo = isNaN(target) ? 0 : target;
            let count = 0;
            const speed = 2000; // Animation duration in ms
            const increment = countTo / (speed / 16); // ~60fps
            
            const updateCount = () => {
                count += increment;
                if (count < countTo) {
                    el.innerText = Math.floor(count).toLocaleString() + (el.innerText.includes('+') ? '+' : '');
                    requestAnimationFrame(updateCount);
                } else {
                    el.innerText = countTo.toLocaleString() + (el.innerText.includes('+') ? '+' : '');
                }
            };
            updateCount();
        };

        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    runCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    }

    // 5. Package & Gallery Category Filter
    const filterTabs = document.querySelectorAll('.btn-filter-tab');
    const filterItems = document.querySelectorAll('[data-category]');

    if (filterTabs.length > 0 && filterItems.length > 0) {
        filterTabs.forEach(tab => {
            tab.addEventListener('click', function() {
                // Remove active class from all tabs
                filterTabs.forEach(t => t.classList.remove('active'));
                // Add active class to clicked tab
                this.classList.add('active');

                const filterValue = this.getAttribute('data-filter');

                filterItems.forEach(item => {
                    const itemCategory = item.getAttribute('data-category');
                    if (filterValue === 'all' || itemCategory === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // 6. Custom Lightbox for Gallery
    const galleryItems = document.querySelectorAll('.gallery-item-wrapper');
    const lightbox = document.getElementById('customLightbox');
    
    if (galleryItems.length > 0 && lightbox) {
        const lightboxImg = lightbox.querySelector('.lightbox-img');
        const lightboxCaption = lightbox.querySelector('.lightbox-caption');
        const lightboxClose = lightbox.querySelector('.lightbox-close-btn');
        const lightboxPrev = lightbox.querySelector('.lightbox-prev');
        const lightboxNext = lightbox.querySelector('.lightbox-next');
        
        let currentIndex = 0;
        let imagesArray = [];

        // Build list of active visible images for navigation
        const updateVisibleImages = () => {
            imagesArray = [];
            galleryItems.forEach(item => {
                // Only include visible items in current navigation
                if (window.getComputedStyle(item).display !== 'none') {
                    const img = item.querySelector('img');
                    const title = item.querySelector('.gallery-item-title')?.innerText || '';
                    imagesArray.push({
                        src: img.getAttribute('src'),
                        title: title,
                        element: item
                    });
                }
            });
        };

        // Open Lightbox
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                updateVisibleImages();
                const clickedSrc = this.querySelector('img').getAttribute('src');
                currentIndex = imagesArray.findIndex(img => img.src === clickedSrc);
                
                showLightboxImage();
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // Disable page scroll
            });
        });

        const showLightboxImage = () => {
            if (imagesArray[currentIndex]) {
                lightboxImg.setAttribute('src', imagesArray[currentIndex].src);
                lightboxCaption.innerText = imagesArray[currentIndex].title;
            }
        };

        // Navigation
        lightboxNext.addEventListener('click', function(e) {
            e.stopPropagation();
            currentIndex = (currentIndex + 1) % imagesArray.length;
            showLightboxImage();
        });

        lightboxPrev.addEventListener('click', function(e) {
            e.stopPropagation();
            currentIndex = (currentIndex - 1 + imagesArray.length) % imagesArray.length;
            showLightboxImage();
        });

        // Close Lightbox
        const closeLightbox = () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto'; // Restore scroll
        };

        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', closeLightbox);
        lightboxImg.addEventListener('click', function(e) {
            e.stopPropagation(); // Avoid closing when clicking image itself
        });

        // Keyboard Controls
        document.addEventListener('keydown', function(e) {
            if (lightbox.classList.contains('active')) {
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowRight') {
                    currentIndex = (currentIndex + 1) % imagesArray.length;
                    showLightboxImage();
                }
                if (e.key === 'ArrowLeft') {
                    currentIndex = (currentIndex - 1 + imagesArray.length) % imagesArray.length;
                    showLightboxImage();
                }
            }
        });
    }

    // 7. Multi-step Booking Form Logic
    const bookingForm = document.getElementById('premiumBookingForm');
    const steps = document.querySelectorAll('.booking-form-step');
    const stepNodes = document.querySelectorAll('.booking-step-node');
    const nextBtns = document.querySelectorAll('.btn-step-next');
    const prevBtns = document.querySelectorAll('.btn-step-prev');
    
    if (steps.length > 0 && bookingForm) {
        let activeStepIndex = 0;

        // Vehicle Tariffs per Kilometer
        const vehicleRates = {
            sedan: 14,
            suv: 18,
            innovacrysta: 22,
            tempotraveller: 26,
            coach: 35
        };

        // Populate package / vehicle if passed as URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        const selectedPackage = urlParams.get('package');
        const selectedVehicle = urlParams.get('vehicle');
        const selectedService = urlParams.get('service');

        if (selectedService) {
            const serviceSelect = document.getElementById('bookingService');
            if (serviceSelect) serviceSelect.value = selectedService;
        }

        if (selectedPackage) {
            const notesField = document.getElementById('bookingNotes');
            if (notesField) notesField.value = `Enquiring for Tour Package: ${decodeURIComponent(selectedPackage)}`;
            
            const serviceSelect = document.getElementById('bookingService');
            if (serviceSelect) serviceSelect.value = 'pilgrimage'; // auto set service
        }

        if (selectedVehicle) {
            const vehicleSelect = document.getElementById('bookingVehicle');
            if (vehicleSelect) vehicleSelect.value = selectedVehicle;

            const serviceSelect = document.getElementById('bookingService');
            if (serviceSelect) serviceSelect.value = 'cab'; // auto set service
        }

        // Live Tariff Estimator Recalculation
        const recalculateTariff = () => {
            const service = document.getElementById('bookingService').value;
            const vehicle = document.getElementById('bookingVehicle').value;
            const estimateCard = document.getElementById('tariffEstimateCard');
            const estDistanceSpan = document.getElementById('estDistance');
            const estCostSpan = document.getElementById('estCost');

            if (!service || !vehicle || !estimateCard || !estDistanceSpan || !estCostSpan) {
                if (estimateCard) estimateCard.style.display = 'none';
                return;
            }

            const ratePerKm = vehicleRates[vehicle] || 14;
            const stopoversCount = document.querySelectorAll('.stopover-input-group').length;

            // Simple premium route distance calculation logic
            // Base journey: 120km. Each added stopover adds 60km.
            let distance = 120 + (stopoversCount * 60);
            let cost = distance * ratePerKm;

            // Format numbers to currency / locale
            estDistanceSpan.innerText = `${distance} km`;
            estCostSpan.innerText = `₹${cost.toLocaleString('en-IN')}`;
            estimateCard.style.display = 'block';
        };

        // Stopover / Custom Route Manager
        const addStopoverBtn = document.getElementById('addStopoverBtn');
        const stopoverContainer = document.getElementById('stopoverContainer');

        if (addStopoverBtn && stopoverContainer) {
            addStopoverBtn.addEventListener('click', function() {
                const stopoverCount = document.querySelectorAll('.stopover-input-group').length;
                if (stopoverCount >= 8) {
                    alert('You can add up to 8 via-point stopovers.');
                    return;
                }

                // Create inputs dynamically
                const inputGroup = document.createElement('div');
                inputGroup.className = 'input-group stopover-input-group mb-2';
                inputGroup.innerHTML = `
                    <span class="input-group-text bg-light text-muted font-heading fw-bold" style="font-size:0.8rem;">Via ${stopoverCount + 1}</span>
                    <input type="text" class="form-control booking-form-control stopover-input" placeholder="Stopover Location (e.g. Srikalahasti, Kanipakam)" required>
                    <button type="button" class="btn btn-outline-danger remove-stopover-btn"><i class="fas fa-trash-alt"></i></button>
                `;

                stopoverContainer.appendChild(inputGroup);

                // Attach listener to new input group for live estimation updates
                inputGroup.querySelector('.stopover-input').addEventListener('input', recalculateTariff);

                // Attach listener to delete stopover
                inputGroup.querySelector('.remove-stopover-btn').addEventListener('click', function() {
                    inputGroup.remove();
                    // Rename dynamic labels
                    document.querySelectorAll('.stopover-input-group').forEach((group, index) => {
                        group.querySelector('.input-group-text').innerText = `Via ${index + 1}`;
                    });
                    recalculateTariff();
                });

                recalculateTariff();
            });
        }

        // Attach listeners to base service and vehicle selection changes
        const serviceField = document.getElementById('bookingService');
        const vehicleField = document.getElementById('bookingVehicle');
        if (serviceField) serviceField.addEventListener('change', recalculateTariff);
        if (vehicleField) vehicleField.addEventListener('change', recalculateTariff);

        // Run initial calculation in case fields are prefilled
        setTimeout(recalculateTariff, 300);

        const updateFormSteps = () => {
            steps.forEach((step, idx) => {
                if (idx === activeStepIndex) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });

            stepNodes.forEach((node, idx) => {
                if (idx === activeStepIndex) {
                    node.classList.add('active');
                    node.classList.remove('completed');
                } else if (idx < activeStepIndex) {
                    node.classList.add('completed');
                    node.classList.remove('active');
                } else {
                    node.classList.remove('active', 'completed');
                }
            });
        };

        const validateStep = (stepIdx) => {
            const activeStep = steps[stepIdx];
            const inputs = activeStep.querySelectorAll('[required]');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('is-invalid');
                } else {
                    input.classList.remove('is-invalid');
                }
            });

            return isValid;
        };

        // Next step click
        nextBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                if (validateStep(activeStepIndex)) {
                    activeStepIndex++;
                    updateFormSteps();
                    // Scroll to top of form
                    document.getElementById('bookingSection').scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Prev step click
        prevBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                if (activeStepIndex > 0) {
                    activeStepIndex--;
                    updateFormSteps();
                    document.getElementById('bookingSection').scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Auto validation styling removal on input
        bookingForm.querySelectorAll('input, select, textarea').forEach(input => {
            input.addEventListener('input', function() {
                if (this.value.trim()) {
                    this.classList.remove('is-invalid');
                }
            });
        });
    }

    // 8. Contact & Booking Form Simulated Submissions + Success Modal
    const formsToSubmit = ['premiumBookingForm', 'premiumContactForm', 'premiumEnquiryForm'];
    const successModal = document.getElementById('successModal');

    formsToSubmit.forEach(formId => {
        const form = document.getElementById(formId);
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();

                // Validate form fields (final validation check)
                const requiredInputs = form.querySelectorAll('[required]');
                let isValid = true;
                let firstInvalidInput = null;
                requiredInputs.forEach(input => {
                    if (!input.value.trim()) {
                        isValid = false;
                        input.classList.add('is-invalid');
                        if (!firstInvalidInput) {
                            firstInvalidInput = input;
                        }
                    } else {
                        input.classList.remove('is-invalid');
                    }
                });

                if (!isValid) {
                    if (firstInvalidInput) {
                        // If it's the booking form, route back to the correct step
                        if (formId === 'premiumBookingForm' && steps.length > 0) {
                            const stepContainer = firstInvalidInput.closest('.booking-form-step');
                            if (stepContainer) {
                                const stepIndex = Array.from(steps).indexOf(stepContainer);
                                if (stepIndex !== -1) {
                                    activeStepIndex = stepIndex;
                                    updateFormSteps();
                                }
                            }
                        }
                        firstInvalidInput.focus();
                        firstInvalidInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                    return;
                }

                // Show visual loading status on button
                const submitBtn = form.querySelector('[type="submit"]');
                const originalBtnText = submitBtn ? submitBtn.innerHTML : '';
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing Request...';
                }

                // If submitting the booking form, capture and populate summary details
                if (formId === 'premiumBookingForm') {
                    const name = document.getElementById('passengerName').value;
                    const phone = document.getElementById('passengerPhone').value;
                    const serviceSelect = document.getElementById('bookingService');
                    const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
                    const vehicleSelect = document.getElementById('bookingVehicle');
                    const vehicleText = vehicleSelect.options[vehicleSelect.selectedIndex].text;
                    const pickup = document.getElementById('pickupAddress').value;
                    const drop = document.getElementById('dropAddress').value;
                    const date = document.getElementById('pickupDate').value;
                    const time = document.getElementById('pickupTime').value;
                    const cost = document.getElementById('estCost').innerText;

                    // Get dynamic stopover route
                    const stopoverInputs = document.querySelectorAll('.stopover-input');
                    let routeList = [pickup];
                    stopoverInputs.forEach(input => {
                        if (input.value.trim()) {
                            routeList.push(input.value.trim());
                        }
                    });
                    routeList.push(drop);
                    const fullRoute = routeList.join(' ➔ ');

                    // Write to summary DOM elements
                    const sName = document.getElementById('summaryName');
                    const sPhone = document.getElementById('summaryPhone');
                    const sServiceVehicle = document.getElementById('summaryServiceVehicle');
                    const sPickup = document.getElementById('summaryPickup');
                    const sRoute = document.getElementById('summaryRoute');
                    const sTime = document.getElementById('summaryTime');
                    const sCost = document.getElementById('summaryCost');

                    if (sName) sName.innerText = name;
                    if (sPhone) sPhone.innerText = phone;
                    if (sServiceVehicle) sServiceVehicle.innerText = `${serviceText} (${vehicleText})`;
                    if (sPickup) sPickup.innerText = pickup;
                    if (sRoute) sRoute.innerText = fullRoute;
                    if (sTime) sTime.innerText = `${date} @ ${time}`;
                    if (sCost) sCost.innerText = cost;
                }

                // Simulate server latency
                setTimeout(function() {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnText;
                    }

                    // Show success modal
                    if (successModal) {
                        successModal.classList.add('active');
                    } else {
                        alert('Thank you! Your inquiry was submitted successfully. Our premium travel concierge will contact you shortly.');
                    }
                }, 600);
            });
        }
    });

    // Close Success Modal & Reset Form programmatically
    const closeSuccessBtn = document.getElementById('closeSuccessBtn');
    if (closeSuccessBtn && successModal) {
        const handleModalClose = function() {
            successModal.classList.remove('active');
            
            // Reset all submitted forms
            formsToSubmit.forEach(formId => {
                const form = document.getElementById(formId);
                if (form) {
                    form.reset();
                    form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
                }
            });

            // Specific resets for booking form (navigate back to step 1)
            if (bookingForm) {
                activeStepIndex = 0;
                updateFormSteps();
                const stopoverContainer = document.getElementById('stopoverContainer');
                if (stopoverContainer) {
                    stopoverContainer.innerHTML = '';
                }
                recalculateTariff();
            }
        };

        closeSuccessBtn.addEventListener('click', handleModalClose);
        successModal.addEventListener('click', function(e) {
            if (e.target === successModal) {
                handleModalClose();
            }
        });
    }

    // 8.5 Contact Form Package prefill
    const contactUrlParams = new URLSearchParams(window.location.search);
    const contactSelectedPkg = contactUrlParams.get('package');
    if (contactSelectedPkg) {
        const contactSubject = document.getElementById('contactSubject');
        const contactMessage = document.getElementById('contactMessage');
        if (contactSubject) {
            contactSubject.value = `Enquiry about ${decodeURIComponent(contactSelectedPkg)} Package`;
        }
        if (contactMessage) {
            contactMessage.value = `Hello SSP Travels,\n\nI would like to enquire about your "${decodeURIComponent(contactSelectedPkg)}" package. Please provide the available dates, vehicle options, customized routing possibilities, and the tariff/pricing structure.`;
        }
    }

    // 9. Floating WhatsApp Custom Template Prefill
    const whatsappBtn = document.querySelector('.whatsapp-float');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const phone = "919876543210"; // Sample official contact number
            const text = encodeURIComponent("Hello SSP Travels, I would like to enquire about your luxury travel and tour packages.");
            window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
        });
    }

    // 10. Service detail redirection helper (prefills booking request type)
    const bookNowTriggers = document.querySelectorAll('[data-book-service]');
    bookNowTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const serviceType = this.getAttribute('data-book-service');
            window.location.href = `booking.html?service=${serviceType}`;
        });
    });
});

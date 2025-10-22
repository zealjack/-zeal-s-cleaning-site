 // Mock data for services
    const services = {
      'apartment-cleaning': {
        title: 'Apartment Cleaning',
        description: 'From dusty rooms, grimy sofas, and unmade beds to spotless, cozy homes—ZealPro Cleaners brings spotless energy to your space with deep cleaning, move-in/move-out, and recurring services.',
        images: [
          { before: 'https://images.unsplash.com/photo-1618221710640-c0eaaa2adb49', after: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c' },
          { before: 'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91', after: 'https://images.unsplash.com/photo-1556911220-bff31c812dba' },
          { before: 'https://images.unsplash.com/photo-1611262588024-d12430b98920', after: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d' },
        ],
      },
      'carpet-cleaning': {
        title: 'Carpet Cleaning',
        description: 'Transform stained, dull carpets into vibrant, odor-free masterpieces with ZealPro Cleaners’ professional carpet cleaning.',
        images: [
          { before: 'https://images.unsplash.com/photo-1615529182904-7c4b5919b1c6', after: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f' },
        ],
      },
      'laundry-services': {
        title: 'Laundry Services',
        description: 'Turn your dirty laundry into crisp, clean clothes with ZealPro Cleaners’ eco-friendly wash, dry, and fold service.',
        images: [
          { before: 'https://images.unsplash.com/photo-1600585153490-11b7b2f941df', after: 'https://images.unsplash.com/photo-1582738411706-bfc8e691d1c2' },
        ],
      },
      'shoe-cleaning': {
        title: 'Shoe Cleaning',
        description: 'Restore your worn, dirty shoes to sparkling, like-new condition with ZealPro Cleaners’ premium shoe cleaning.',
        images: [
          { before: 'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91', after: 'https://images.unsplash.com/photo-1549294413-0a3f3d8f2e6b' },
        ],
      },
    };

    // Show service section
    function showService(serviceId) {
      document.querySelectorAll('section[id^="service-"]').forEach(section => {
        section.classList.add('hidden');
      });
      document.getElementById(`service-${serviceId}`).classList.remove('hidden');
      document.getElementById('main-content').scrollIntoView({ behavior: 'smooth' });
    }

    // Pricing calculator
    function calculatePrice() {
      const service = document.getElementById('service-select').value;
      const size = parseFloat(document.getElementById('size-input').value) || 1000;
      let basePrice = service === 'apartment' ? 100 : service === 'carpet' ? 50 : service === 'laundry' ? 20 : 30;
      let quote = basePrice * (size / 1000);
      document.getElementById('quote-result').textContent = `Estimated Price: $${quote.toFixed(2)}`;
    }

    // Contact form submission
    function handleContactSubmit(event) {
      event.preventDefault();
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const message = document.getElementById('contact-message').value;
      console.log('Contact Form Submitted:', { name, email, message });
      alert('Message sent successfully! (Mock submission)');
      document.getElementById('contact-form').reset();
    }

    // Booking slot
    function bookSlot() {
      const date = document.getElementById('booking-date').value;
      if (date) {
        alert(`Booking confirmed for ${date}! (Mock submission)`);
      } else {
        alert('Please select a date.');
      }
    }

    // Section animation with IntersectionObserver
    document.addEventListener('DOMContentLoaded', () => {
      const sections = document.querySelectorAll('section');
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      }, { threshold: 0.1 });
      sections.forEach(section => observer.observe(section));
    });
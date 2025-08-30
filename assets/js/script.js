document.addEventListener('DOMContentLoaded', function () {

    // Pricing Toggle Functionality
    const pricingToggle = document.getElementById('pricing-toggle');
    if (pricingToggle) {
        pricingToggle.addEventListener('change', function () {
            const prices = document.querySelectorAll('.card-price');

            if (this.checked) {
                // Annual
                prices.forEach(price => {
                    const annualPrice = price.getAttribute('data-annual');
                    if(annualPrice){
                        price.innerHTML = `$${annualPrice}<span class="text-muted">/yr</span>`;
                    }
                });
            } else {
                // Monthly
                prices.forEach(price => {
                    const monthlyPrice = price.getAttribute('data-monthly');
                    if(monthlyPrice){
                        price.innerHTML = `$${monthlyPrice}<span class="text-muted">/mo</span>`;
                    }
                });
            }
        });
    }

    // Initialize AOS
    AOS.init({
        duration: 800,
        once: true
    });

});
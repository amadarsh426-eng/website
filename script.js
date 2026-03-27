// 1. Wait for the DOM to load
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('.aesthetic-form');
    const submitBtn = document.querySelector('.submit-glow');

    // 2. Add the Event Listener
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Stop page from refreshing

        // 3. UI Feedback: Change button to "Sending" state
        const originalText = submitBtn.innerText;
        submitBtn.innerText = "Sending message...";
        submitBtn.style.opacity = "0.7";
        submitBtn.disabled = true;

        // 4. Capture Form Data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        try {
            // 5. Send data to your Node.js server
            // Ensure your server.js is running on Port 3000
            const response = await fetch('http://localhost:3000/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                // 6. UI Feedback: Success State
                submitBtn.innerText = "Message successfully sent!";
                submitBtn.style.background = "#22c55e"; // Success Green
                submitBtn.style.opacity = "1";

                // Clear the form fields
                contactForm.reset();

                // Reset button after 4 seconds
                setTimeout(() => {
                    submitBtn.innerText = originalText;
                    submitBtn.style.background = ""; // Returns to CSS default
                    submitBtn.disabled = false;
                }, 4000);

            } else {
                throw new Error('Server responded with an error');
            }
        } catch (error) {
            // 7. UI Feedback: Error State
            console.error("Connection Error:", error);
            submitBtn.innerText = "Error! Please try again";
            submitBtn.style.background = "#ef4444"; // Error Red
            submitBtn.disabled = false;
            submitBtn.style.opacity = "1";
        }
    });
});

// Wait for the DOM to fully load before running the script
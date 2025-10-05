# **App Name**: retard.com

## Core Features:

- Parodic Flight Search: Allows users to input flight details (origin, destination, date, 'delay class') and find 'ideal delays'. Generates a result card with a parodically discounted price and estimated delay time.
- Live Delay Ticker: A dynamically updating table (using flip animations) displaying fictional flight delays, including flight number, origin, destination, scheduled time, new time, and status. Includes a button to add a random delay.
- LastMintue Offers: Displays a grid of three 'Fuchsia Offer' cards promoting humorous deals, such as 'One-way ticket (delay included)' and 'Uncertain return'. Each card has a badge indicating a significant discount if the flight departs 'one day'.
- Post-Takeoff Service (SAD) Timeline: Presents a comical timeline of the 'compensation process' using SVG icons, culminating in a CTA to download an imaginary form that triggers a humorous 'server too busy' toaster notification.
- Testimonial Display: Showcases three customer testimonials in speech bubbles, each featuring absurd experiences related to flight delays.
- FAQ Accordions: Implements a series of FAQ accordions providing comical answers to questions about flight delays and related topics.

## Style Guidelines:

- Primary color: Cyan (#00BCD4) for a Tunizerre brand feel. In HSL this is approximately (187, 100%, 42%)
- Background color: Dark navy blue (#0F1020), providing a high-contrast backdrop.  In HSL this is approximately (233, 39%, 10%)
- Accent color: Fuchsia (#FF2D8F) to highlight LastMinute promo items and interactive elements, drawing attention with its vibrancy. In HSL this is approximately (338, 100%, 59%)
- Font: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, "Helvetica Neue", Arial', a system font stack, for broad compatibility.
- Use minimalistic, inline SVGs to represent clouds, suitcases, and a delayed airplane, ensuring fast loading times and scalability.
- Employ card-based layouts with rounded corners (1.25rem) and subtle shadows to create a modern and clean interface.
- Incorporate subtle CSS micro-animations for interactivity, such as button scaling on hover and animated flip boards, to enhance the user experience without heavy performance costs.
# MASTER DEVELOPMENT BRIEF — PRANAV SAKHARE PORTFOLIO WEBSITE

Act as a senior creative developer, award-winning interactive website designer, frontend engineer and GSAP animation specialist.

Your task is to design and develop a fully functional, premium, cinematic portfolio website for Pranav Sakhare, a video editor and motion designer.

This is not a generic portfolio template. The website must reproduce the visual direction and interactions described below.

Do not sacrifice visual accuracy for convenience.

---

# 1. CORE OBJECTIVE

Build a responsive, interactive portfolio website with five navigation sections:

1. Home
2. Portfolio
3. About
4. Experience
5. Contact

The website has two primary visual environments:

- HOME: Minimal, monochromatic, editorial portfolio design.
- PORTFOLIO: Cinematic movie theatre environment with the owner standing in front of the cinema screen.

The transition between these environments is a signature feature.

# 2. REFERENCE IMAGES — STRICT VISUAL GUIDANCE

Two reference images will be supplied:

REFERENCE 1:
Minimalist Monochrome Portfolio Homepage.png

Use this as the primary visual reference for the Home page.

REFERENCE 2:
Edited_ Stories Untold.png

Use this as the primary visual reference for the Portfolio page.

IMPORTANT:
Use the actual supplied images as visual assets wherever appropriate. Do not generate replacements or redesign the photographs.

If the images are not available in the project directory, ask me to place them inside the project's public/assets/references folder.

Preserve the original subject, composition, proportions and photographic appearance.

# 3. HOME PAGE

Design the first screen based closely on Reference Image 1.

Visual direction:
- Minimal monochromatic white and grey background.
- Premium editorial typography.
- Large black serif headline.
- Clean sans-serif supporting typography.
- Central portrait.
- Softly blurred grey rectangular elements positioned around the portrait.
- Minimal navigation.
- Generous whitespace.

Navigation:
Pranav Sakhare

Home | Portfolio | About | Experience | Contact

Let's Talk button on the right.

Hero headline:
"Turn thoughts
into process."

Supporting text:
"Video editor & motion designer, crafting ideas into engaging stories."

Primary button:
"Explore My Work"

Secondary button:
"Watch Reel"

Keep the layout sophisticated and visually balanced.

The floating grey rectangles must remain subtle, flat and softly blurred. Do not introduce unnecessary 3D glass objects.

# 4. PORTFOLIO TRANSITION — MOST IMPORTANT ANIMATION REQUIREMENT

This is a strict interaction requirement.

The pixel-reveal animation must happen ONLY when the visitor clicks the Portfolio navigation button from the Home page.

Sequence:

1. Visitor starts on the Home page.
2. Visitor clicks Portfolio.
3. The Home environment transitions away.
4. Reference Image 2 begins revealing through a progressive pixel/mosaic reveal animation.
5. The pixels progressively resolve into the actual full-resolution theatre photograph.
6. The animation finishes.
7. The complete cinema environment becomes visible.
8. Four glassmorphism category elements appear on the cinema screen.

Animation requirements:

- Create a visually sophisticated pixel reveal using a custom canvas or another appropriate performant technique.
- Use a controlled grid of pixels that progressively reveal the actual theatre image.
- Avoid random glitch effects.
- Avoid cheap digital distortion.
- Avoid excessive flashing.
- The theatre image must remain recognizable throughout the reveal.
- The final image must match Reference Image 2.

STRICT RULES:

- Never play the pixel reveal on initial website loading.
- Never play it when clicking Home.
- Never play it when clicking About.
- Never play it when clicking Experience.
- Never play it when clicking Contact.
- It must ONLY play on Home → Portfolio navigation.

Do not accidentally trigger it again when returning from About or Experience to the Portfolio environment.

# 5. THE CINEMA ENVIRONMENT

After the pixel reveal, recreate the theatre scene from Reference Image 2.

Design requirements:

- Dark cinematic environment.
- Warm amber and subtle golden lighting.
- Theatre seating and large cinema screen.
- My actual photograph positioned in the foreground.
- Maintain the original composition.
- The cinema screen should be the main interaction area.

The four portfolio category elements must appear ON the cinema screen.

# 6. FOUR PORTFOLIO CATEGORIES

Create four elegant 2D glassmorphism panels.

Categories:

01 — TALKING HEAD
02 — BRAND ADS
03 — MOTION GRAPHICS
04 — CINEMATIC CUTS

Visual requirements:

- Flat 2D glassmorphism.
- Frosted/translucent appearance.
- Subtle borders and highlights.
- Restrained transparency.
- Premium typography.
- Panels must look attached to the cinema screen.
- No bulky 3D glass objects.
- No exaggerated perspective.
- No unnecessary floating animations.

The four panels should be arranged elegantly within the cinema screen.

Hover interaction:
- Subtle brightness increase.
- Smooth border highlight.
- Small scale or opacity transition.
- Clearly indicate that each panel is clickable.

Click interaction:
Open the corresponding portfolio category and display its projects.

# 7. YOUTUBE VIDEO INTEGRATION

All portfolio videos must play directly inside the website.

Do not redirect visitors to YouTube when they click a project.

Use official YouTube embed functionality.

Convert YouTube Shorts URLs into their corresponding embed URLs using the video IDs.

Do not download or host copies of the videos.

TALKING HEAD — 4 VIDEOS

1. https://youtube.com/shorts/kZTI6ZtqSus
2. https://youtube.com/shorts/8M9UcX6PPz0
3. https://youtube.com/shorts/UvQ6ZBV0Axk
4. https://youtube.com/shorts/UFR_Zu7ewMw

BRAND ADS — 3 VIDEOS

1. https://youtube.com/shorts/6CAKdo-trEE
2. https://youtube.com/shorts/CjRA5PQA9sk
3. https://youtube.com/shorts/2b13jL4KeHU

MOTION GRAPHICS — 1 VIDEO

1. https://youtu.be/4Zw1UX79d6Y

CINEMATIC CUTS — 6 VIDEOS

Creator Shorts:

1. https://youtube.com/shorts/VZuwX1QYGa4
2. https://youtube.com/shorts/s-7NLn-wWoU
3. https://youtube.com/shorts/d1VTGBvQhWI

Long-form projects:

4. https://youtu.be/wN8M0oIn-A4
5. https://youtu.be/mT9pCR-lpkg
6. https://youtu.be/WF8GzzJifgQ

VIDEO PLAYER REQUIREMENTS:

- Responsive video layout.
- Maintain the appropriate aspect ratio.
- Vertical videos should retain their 9:16 proportions.
- Horizontal videos should retain their 16:9 proportions.
- Clicking a project should open an elegant playback experience.
- Provide a clear close/back interaction.
- Support normal YouTube player controls.
- Do not autoplay multiple videos.
- Lazy-load video embeds.
- Keep the theatre environment consistent with the website's overall design.

# 8. ABOUT / EXPERIENCE / CONTACT TRANSITIONS

These sections use a completely different animation from the Portfolio transition.

Remember the softly blurred grey rectangular elements visible around the person on the Home page?

Use that visual concept for these sections.

When a visitor clicks About, Experience or Contact:

1. Identify the corresponding grey rectangular element.
2. Animate the camera/view towards that rectangle.
3. Move the selected rectangle into focus.
4. Expand it smoothly into a larger content panel.
5. Reveal the relevant information inside.

The transition should feel like entering a small information space.

IMPORTANT:

- Do not use the pixel reveal for these sections.
- Do not navigate to generic, unrelated page templates.
- Keep the interaction visually connected to the original Home design.
- Create a consistent close/back transition.
- Prevent overlapping navigation transitions.

ABOUT CONTENT:

"I'm Pranav Sakhare, a video editor and motion designer. I create engaging finance content, brand advertisements, motion graphics and cinematic edits."

Design this section with elegant typography and a concise professional presentation.

EXPERIENCE CONTENT:

"Video editor for a finance content creator; edited educational finance videos, YouTube videos and short-form reels. Also worked on Meta Ads creatives for a clothing brand."

Present this as a professional experience timeline or editorial information layout.

CONTACT CONTENT:

Email: pranavsakhare114@gmail.com

Instagram: p.r.n.av

WhatsApp: 9699782876

Make these functional:
- Email opens an email composition.
- Instagram opens the Instagram profile.
- WhatsApp opens a conversation using the appropriate WhatsApp link.

Do not invent additional personal information.

# 9. WATCH REEL AND LET'S TALK

WATCH REEL:
Connect this button to a featured showreel playback experience.

If a dedicated showreel URL has not been provided, create a clearly marked placeholder and ask me for the correct video.

LET'S TALK:
Open the Contact experience.

# 10. TECHNOLOGY STACK

Use an appropriate modern frontend architecture.

Preferred:
- React.
- Vite or Next.js, choosing the simplest suitable option.
- GSAP for advanced transitions.
- CSS for styling and glassmorphism.
- Canvas or an appropriate custom animation implementation for the pixel reveal.

Avoid unnecessary dependencies.

Build reusable components for:
- Navigation.
- Home page.
- Theatre environment.
- Pixel reveal.
- Glass category panels.
- Video gallery.
- Information panels.
- Contact interactions.

Maintain clean project structure.

# 11. RESPONSIVE DESIGN

The website must work on:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Do not simply shrink the desktop layout.

Mobile-specific requirements:

- Reposition the portrait and typography.
- Make navigation accessible.
- Adapt the cinema screen and theatre photograph.
- Keep the four categories easy to tap.
- Maintain readable information panels.
- Maintain correct video aspect ratios.
- Avoid horizontal overflow.
- Ensure animations do not cause performance problems.

Respect reduced-motion accessibility preferences.

# 12. PERFORMANCE AND QUALITY

My primary development machine is a MacBook Air M2.

Keep the project lightweight.

Requirements:

- Avoid unnecessarily large dependencies.
- Do not download YouTube videos.
- Optimize image assets.
- Lazy-load offscreen content.
- Avoid excessive animation loops.
- Clean up animation timelines and event listeners.
- Prevent memory leaks.
- Ensure smooth navigation.
- Avoid unnecessary storage consumption.

# 13. DEVELOPMENT PROCESS — FOLLOW THIS ORDER

Do not attempt to build the entire website in one uncontrolled operation.

Work in these phases:

PHASE 1 — PROJECT SETUP
- Check the development environment.
- Create the project.
- Install the necessary dependencies.
- Establish the folder structure.
- Confirm the project runs.

PHASE 2 — HOME PAGE
- Implement the complete landing page.
- Match Reference Image 1.
- Add responsive layout.
- Implement navigation.

PHASE 3 — PORTFOLIO TRANSITION
- Implement the pixel reveal.
- Use Reference Image 2.
- Ensure the animation only triggers on Home → Portfolio.

PHASE 4 — THEATRE PORTFOLIO
- Implement the four glass panels.
- Add hover interactions.
- Add category navigation.

PHASE 5 — YOUTUBE PROJECTS
- Integrate all 14 supplied projects.
- Implement video playback.
- Test vertical and horizontal video layouts.

PHASE 6 — ABOUT / EXPERIENCE / CONTACT
- Implement grey rectangle expansion transitions.
- Add the actual content.
- Add functional contact links.

PHASE 7 — FINAL POLISH
- Test all navigation.
- Test all animations.
- Test all YouTube embeds.
- Test desktop and mobile.
- Fix visual inconsistencies.
- Check performance and accessibility.

# 14. IMPORTANT WORKING INSTRUCTIONS

I am not an experienced programmer.

Explain technical steps in simple language.

Do not overwhelm me with unnecessary technical explanations.

Before implementing each phase:
1. Explain what you are about to build.
2. Identify any missing assets or information.
3. Implement the phase.
4. Run the application.
5. Test the implementation.
6. Explain how I can inspect the result.

Do not silently skip requirements.

Do not replace the supplied design with a generic template.

Do not invent images, projects, client names, testimonials, statistics or professional achievements.

If a requirement is ambiguous, ask me before making a significant design decision.

Keep existing working components intact when implementing later phases.

# FINAL CREATIVE DIRECTION

The final website should feel like a premium creative portfolio combining:

- Minimalist editorial design.
- Cinematic storytelling.
- Interactive motion design.
- Elegant 2D glassmorphism.
- Smooth, intentional transitions.

The most important thing is that the website feels cohesive.

Every animation must have a purpose.

Every interaction must feel intentional.

The website should communicate the identity of a professional video editor and motion designer through the experience itself.

Begin with PHASE 1 only. Do not rush ahead and build everything simultaneously.
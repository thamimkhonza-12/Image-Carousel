# 🎠 Elite Image Carousel

A modern, reusable image carousel built with vanilla JavaScript.  
It supports smooth infinite looping, drag/swipe interactions, autoplay, and full keyboard accessibility.



# 🚀 Live Demo
👉 https://your-live-demo-link.com




# ✨ Features

- 🔁 Infinite loop (no snapping or reset jump)
- ▶️ Auto-play with pause on hover
- 🖱 Drag support (mouse + touch swipe)
- ⌨ Keyboard navigation (arrow keys)
- 🔘 Indicator dots for direct navigation
- 🖼 Lazy-loaded images for performance
- ♿ Accessible (ARIA labels + focus support)
- 📱 Fully responsive (mobile + desktop)



# 🛠 Tech Stack

- HTML5
- CSS3 (modern transitions + glass UI)
- Vanilla JavaScript (no libraries)



# 🧠 Key Implementation Details

# 🔁 Infinite Loop
Implemented by cloning first and last slides and resetting the track position on `transitionend`, creating a seamless looping effect.

# 🖱 Drag Interaction
Custom pointer tracking logic handles both mouse and touch events for smooth swipe navigation.

# ⌨ Accessibility
- `tabindex` added to make carousel focusable
- Keyboard arrow navigation supported
- ARIA labels included for screen readers



# ⚖️ Trade-offs

- Chose vanilla JS instead of a library to demonstrate core DOM and event handling skills
- Manual drag logic increases complexity but improves learning value and control



# 🚀 Future Improvements

- Add momentum-based physics for drag (inertia)
- Add fade transition mode
- Support dynamic image loading via API
- Convert into reusable ES6 class or React component



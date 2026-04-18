/**
 * PulseFlow Prototype Logic
 */

// Navigation Logic
function navigate(viewId) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active-view');
    });

    // Show target view
    const targetView = document.getElementById(`view-${viewId}`);
    if (targetView) {
        targetView.classList.add('active-view');
    }

    // Update nav icons
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    const activeNav = document.getElementById(`nav-${viewId}`);
    if (activeNav) {
        activeNav.classList.add('active');
    }

    // Trigger view-specific animations or logic
    if (viewId === 'home') {
        animateHeatmap();
    }
}

// Simulate joining the Virtual Queue
function joinQueue(buttonElement) {
    // Change button state
    const originalText = buttonElement.innerHTML;
    buttonElement.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing';
    buttonElement.disabled = true;

    // Simulate network request
    setTimeout(() => {
        buttonElement.innerHTML = '<i class="fa-solid fa-check"></i> Joined';
        buttonElement.classList.remove('primary-btn');
        buttonElement.classList.add('secondary-btn');
        
        // Show Active Queue Status
        const activeQueue = document.getElementById('active-queue');
        activeQueue.classList.remove('hidden');
        
        // Haptic feedback simulation
        if(navigator.vibrate) navigator.vibrate(200);

        // Notify user via alert after 2 seconds
        setTimeout(() => {
            alert("PulseFlow Alert: It's almost your turn! Please head to Grab & Go Lane 3 at Section 108.");
        }, 3000);

    }, 1200);
}

// Simulate Heatmap dynamic updates
function animateHeatmap() {
    const zones = document.querySelectorAll('.zone');
    zones.forEach(zone => {
        // Randomly adjust size slightly to simulate live data
        const scale = 0.9 + Math.random() * 0.3;
        zone.style.transform = `scale(${scale})`;
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Initial heatmap animation setup
    setInterval(animateHeatmap, 3000);

    // Haptic Toggle Event
    const hapticToggle = document.getElementById('haptic-toggle');
    if(hapticToggle) {
        hapticToggle.addEventListener('change', (e) => {
            if(e.target.checked && navigator.vibrate) {
                navigator.vibrate([100, 50, 100]); // Quick double vibrate
            }
        });
    }

    // Tooltip logic for heatmap (simple implementation)
    const tooltips = document.querySelectorAll('.tooltip');
    tooltips.forEach(t => {
        t.addEventListener('click', () => {
            const tip = t.getAttribute('data-tooltip');
            alert(`Area Status: ${tip}`);
        });
    });
});

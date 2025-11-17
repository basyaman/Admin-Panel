// --- State ---
let currentView = "dashboard"; // default


document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  // open initial view from ?view=... or default
  const params = new URLSearchParams(location.search);
  const initial = params.get("view") || currentView;
  const initialLink = document.querySelector(`.nav-link[data-target="${initial}"]`);
  
  if(initialLink){
    updateNavigation(initialLink);
    switchToView(initial);
  }else{
    switchToView(currentView);
  }

  // handle back/forward
 

function setupNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const target = link.dataset.target;
      if(target){
        switchToView(target);
        updateNavigation(link);
      }
    });
  });
}

// Update navigation
function updateNavigation(activeLink) {
  document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
  if (activeLink) activeLink.classList.add('active');
}

function switchToView(viewName) {
  currentView = viewName;
  showView(viewName);
  updateViewTitle(viewName);
  updateURL(viewName);
}
//update url
function updateURL(viewName){
  const url = new URL(window.location);
  url.searchParams.set("view",viewName);
  history.pushState({view:viewName},"",url);
} 

// Update view title (make sure keys match your data-targets)
function updateViewTitle(viewName) {
  const titles = {
    dashboard: 'Dashboard',
    users: 'Users',     // your sidebar uses "customers"
    products: 'Products',
    orders: 'Orders',
    staff: 'Staff',
    drivers: 'Drivers',
  };
  const el = document.getElementById('view-title');
  if (el) el.textContent = titles[viewName] || viewName.charAt(0).toUpperCase() + viewName.slice(1);
}

// Show view with a small transition
function showView(viewName) {
  document.querySelectorAll('.view').forEach(view => {
    view.classList.add('hidden');
    // reset any inline transition from a previous show
    view.style.transition = '';
    view.style.opacity = '';
    view.style.transform = '';
  });
  
  const targetView = document.getElementById(`view-${viewName}`);
  if (targetView) {
    targetView.classList.remove('hidden');
    targetView.style.opacity = '0';
    targetView.style.transform = 'translateY(20px)';
    requestAnimationFrame(() => {
      targetView.style.transition = 'all 0.3s ease';
      targetView.style.opacity = '1';
      targetView.style.transform = 'translateY(0)';
    });
  } else {
    // helpful debug if an ID is mismatched
    console.warn(`No element with id="view-${viewName}"`);
  }
}
});



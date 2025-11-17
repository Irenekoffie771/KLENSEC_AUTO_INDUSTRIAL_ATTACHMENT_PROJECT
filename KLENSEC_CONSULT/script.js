// Enhanced Klensec Auto Platform with Full Functionality
class KlensecAutoApp {
    constructor() {
        this.currentUser = null;
        this.demoData = this.initializeDemoData();
        this.init();
    }

    initializeDemoData() {
        return {
            users: {
                'client@klensec.com': { 
                    password: 'client123', 
                    role: 'client', 
                    name: 'John Client',
                    vehicles: [
                        { id: 1, make: 'Range Rover', model: 'Sport', year: 2022, plate: 'GL 1234' },
                        { id: 2, make: 'BMW', model: 'X5', year: 2020, plate: 'GL 5678' }
                    ],
                    appointments: [
                        { id: 1, vehicleId: 1, service: 'Oil Change', date: '2024-01-15', time: '10:00', status: 'completed' },
                        { id: 2, vehicleId: 2, service: 'Brake Service', date: '2024-01-20', time: '14:00', status: 'scheduled' }
                    ],
                    loyaltyPoints: 1250
                },
                'employee@klensec.com': { 
                    password: 'employee123', 
                    role: 'employee', 
                    name: 'Jane Technician',
                    schedule: [
                        { id: 1, client: 'John Client', vehicle: 'Range Rover Sport', service: 'Oil Change', time: '10:00-12:00', status: 'completed' },
                        { id: 2, client: 'Mike Johnson', vehicle: 'Mercedes C300', service: 'Brake Inspection', time: '14:00-16:00', status: 'scheduled' }
                    ],
                    performance: { completed: 45, rating: 4.8 }
                },
                'admin@klensec.com': { 
                    password: 'admin123', 
                    role: 'admin', 
                    name: 'Admin User' 
                }
            },
            services: [
                { id: 1, name: 'Oil Change', price: 250, duration: '1 hour', category: 'maintenance' },
                { id: 2, name: 'Brake Service', price: 450, duration: '2 hours', category: 'repair' },
                { id: 3, name: 'Engine Diagnostic', price: 350, duration: '1.5 hours', category: 'repair' },
                { id: 4, name: 'Luxury Detailing', price: 800, duration: '3 hours', category: 'premium' }
            ],
            appointments: [
                { id: 1, client: 'John Client', vehicle: 'Range Rover Sport', service: 'Oil Change', date: '2024-01-15', time: '10:00', employee: 'Jane Technician', status: 'completed' },
                { id: 2, client: 'Mike Johnson', vehicle: 'Mercedes C300', service: 'Brake Inspection', date: '2024-01-20', time: '14:00', employee: 'Jane Technician', status: 'scheduled' }
            ]
        };
    }

    init() {
        this.checkLoginStatus();
        this.setupEventListeners();
        this.setupModals();
        this.loadDashboardData();
    }

    setupEventListeners() {
        // Login functionality
        document.getElementById('loginBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showModal('loginModal');
        });

        // Register functionality
        document.getElementById('registerBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.showModal('registerModal');
        });

        // Portal-specific login buttons
        document.querySelectorAll('.client-login').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showModal('loginModal');
                setTimeout(() => this.selectPortal('client'), 100);
            });
        });

        document.querySelectorAll('.employee-login').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showModal('loginModal');
                setTimeout(() => this.selectPortal('employee'), 100);
            });
        });

        document.querySelectorAll('.admin-login').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showModal('loginModal');
                setTimeout(() => this.selectPortal('admin'), 100);
            });
        });

        // Form submissions
        document.getElementById('loginForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        document.getElementById('registerForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // Modal navigation
        document.getElementById('showRegister')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.hideModal('loginModal');
            this.showModal('registerModal');
        });

        document.getElementById('showLogin')?.addEventListener('click', (e) => {
            e.preventDefault();
            this.hideModal('registerModal');
            this.showModal('loginModal');
        });
    }

    setupModals() {
        // Close modals
        document.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                this.hideModal(modal.id);
            });
        });

        // Portal selection
        document.querySelectorAll('.portal-option').forEach(option => {
            option.addEventListener('click', () => {
                this.selectPortal(option.dataset.portal);
            });
        });

        // Close modal when clicking outside
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.hideModal(modal.id);
                }
            });
        });
    }

    selectPortal(portal) {
        document.querySelectorAll('.portal-option').forEach(opt => {
            opt.classList.remove('active');
        });
        document.querySelector(`[data-portal="${portal}"]`).classList.add('active');
    }

    async handleLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const portal = document.querySelector('.portal-option.active').dataset.portal;
        const submitBtn = document.querySelector('#loginForm button[type="submit"]');

        // Validation
        if (!username || !password) {
            this.showNotification('Please fill in all fields', 'error');
            return;
        }

        // Show loading
        submitBtn.classList.add('loading');

        // Simulate API call
        setTimeout(() => {
            submitBtn.classList.remove('loading');

            if (this.demoData.users[username] && 
                this.demoData.users[username].password === password && 
                this.demoData.users[username].role === portal) {
                
                this.currentUser = { username, ...this.demoData.users[username] };
                localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
                
                this.showNotification(`Welcome back, ${this.currentUser.name}!`, 'success');
                this.hideModal('loginModal');
                
                // Redirect based on role
                setTimeout(() => {
                    switch(portal) {
                        case 'client':
                            window.location.href = 'portals/client-portal.html';
                            break;
                        case 'employee':
                            window.location.href = 'portals/employee-portal.html';
                            break;
                        case 'admin':
                            window.location.href = 'portals/admin-portal.html';
                            break;
                    }
                }, 1500);
            } else {
                this.showNotification('Invalid credentials. Please try again.', 'error');
            }
        }, 1500);
    }

    async handleRegister() {
        const formData = {
            name: document.getElementById('regName').value,
            email: document.getElementById('regEmail').value,
            phone: document.getElementById('regPhone').value,
            password: document.getElementById('regPassword').value,
            confirm: document.getElementById('regConfirm').value
        };

        const submitBtn = document.querySelector('#registerForm button[type="submit"]');

        // Validation
        if (!formData.name || !formData.email || !formData.password) {
            this.showNotification('Please fill in all required fields', 'error');
            return;
        }

        if (formData.password !== formData.confirm) {
            this.showNotification('Passwords do not match', 'error');
            return;
        }

        if (formData.password.length < 6) {
            this.showNotification('Password must be at least 6 characters', 'error');
            return;
        }

        // Show loading
        submitBtn.classList.add('loading');

        // Simulate registration
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            this.showNotification('Account created successfully! You can now login.', 'success');
            this.hideModal('registerModal');
            this.showModal('loginModal');
        }, 2000);
    }

    checkLoginStatus() {
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUIForLoggedInUser();
        }
    }

    updateUIForLoggedInUser() {
        const loginBtn = document.getElementById('loginBtn');
        if (loginBtn && this.currentUser) {
            loginBtn.innerHTML = `<i class="fas fa-user"></i> ${this.currentUser.role.charAt(0).toUpperCase() + this.currentUser.role.slice(1)} Portal`;
            loginBtn.style.background = 'var(--accent)';
        }
    }

    logout() {
        localStorage.removeItem('currentUser');
        this.currentUser = null;
        window.location.href = '../index.html';
    }

    showModal(modalId) {
        document.getElementById(modalId).style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    hideModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        document.body.appendChild(notification);
        
        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });
        
        // Auto remove
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }

    loadDashboardData() {
        // Load any initial dashboard data needed
        console.log('Loading dashboard data...');
    }

    // Client-specific methods
    bookAppointment(service, vehicleId, date, time) {
        const appointment = {
            id: Date.now(),
            service,
            vehicleId,
            date,
            time,
            status: 'scheduled'
        };
        
        // In a real app, this would be an API call
        this.demoData.appointments.push(appointment);
        this.showNotification('Appointment booked successfully!', 'success');
        return appointment;
    }

    // Employee-specific methods
    updateServiceStatus(appointmentId, status) {
        const appointment = this.demoData.appointments.find(a => a.id === appointmentId);
        if (appointment) {
            appointment.status = status;
            this.showNotification(`Service status updated to ${status}`, 'success');
        }
    }

    // Admin-specific methods
    generateReport(type, dateRange) {
        // Simulate report generation
        this.showNotification(`${type} report generated for ${dateRange}`, 'success');
        return { data: [], summary: {} };
    }
}

// Initialize the application
const app = new KlensecAutoApp();

// Utility functions for portal pages
function initializePortal(role) {
    const app = new KlensecAutoApp();
    
    // Check if user has permission to access this portal
    if (app.currentUser && app.currentUser.role === role) {
        loadPortalData(role);
        setupPortalInteractions(role);
    } else {
        window.location.href = '../index.html';
    }
}

function loadPortalData(role) {
    switch(role) {
        case 'client':
            loadClientDashboard();
            break;
        case 'employee':
            loadEmployeeDashboard();
            break;
        case 'admin':
            loadAdminDashboard();
            break;
    }
}

function setupPortalInteractions(role) {
    // Setup role-specific interactions
    document.querySelectorAll('.btn, button').forEach(button => {
        if (!button.onclick) {
            button.addEventListener('click', (e) => {
                if (button.type !== 'submit' && !button.href) {
                    e.preventDefault();
                    handleButtonAction(button, role);
                }
            });
        }
    });
}

function handleButtonAction(button, role) {
    const action = button.textContent.trim();
    const app = new KlensecAutoApp();
    
    button.classList.add('loading');
    
    setTimeout(() => {
        button.classList.remove('loading');
        
        switch(role) {
            case 'client':
                handleClientAction(action, app);
                break;
            case 'employee':
                handleEmployeeAction(action, app);
                break;
            case 'admin':
                handleAdminAction(action, app);
                break;
        }
    }, 1500);
}

function handleClientAction(action, app) {
    switch(action) {
        case 'Book Service':
            app.showNotification('Opening service booking...', 'info');
            break;
        case 'View Service History':
            app.showNotification('Loading service history...', 'info');
            break;
        case 'Manage Vehicles':
            app.showNotification('Opening vehicle management...', 'info');
            break;
        default:
            app.showNotification(`Action: ${action}`, 'info');
    }
}

function handleEmployeeAction(action, app) {
    switch(action) {
        case 'Start Service':
            app.showNotification('Starting service...', 'info');
            break;
        case 'View Schedule':
            app.showNotification('Loading schedule...', 'info');
            break;
        case 'Update Task':
            app.showNotification('Updating task...', 'info');
            break;
        default:
            app.showNotification(`Action: ${action}`, 'info');
    }
}

function handleAdminAction(action, app) {
    switch(action) {
        case 'Add User':
            app.showNotification('Opening user creation...', 'info');
            break;
        case 'Generate Report':
            app.showNotification('Generating report...', 'info');
            break;
        case 'System Settings':
            app.showNotification('Opening system settings...', 'info');
            break;
        default:
            app.showNotification(`Action: ${action}`, 'info');
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { KlensecAutoApp, initializePortal };
}
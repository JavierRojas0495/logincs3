// ============================================
// SISTEMA DE CARGA DINÁMICA DE VISTAS
// ============================================

class ViewLoader {
    constructor() {
        this.currentView = 'login';
        this.views = {
            'login': 'views/login.html?v=3',
            'centro-costo': 'views/centro-costo.html?v=3',
            'dashboard': 'views/dashboard.html?v=3'
        };
        this.loadedViews = new Map();
    }

    async loadView(viewName) {
        console.log('Intentando cargar vista:', viewName);
        try {
            // Limpiar caché para forzar recarga
            this.loadedViews.delete(viewName);
            
            // Si la vista ya está cargada, solo la mostramos
            if (this.loadedViews.has(viewName)) {
                console.log('Vista ya cargada, mostrando:', viewName);
                this.showView(viewName);
                return;
            }

            // Cargar la vista desde el archivo
            console.log('Cargando vista desde archivo:', this.views[viewName]);
            const response = await fetch(this.views[viewName]);
            if (!response.ok) {
                throw new Error(`Error al cargar la vista: ${response.status}`);
            }
            const html = await response.text();
            console.log('HTML cargado exitosamente para:', viewName);
            
            // Guardar la vista en caché
            this.loadedViews.set(viewName, html);
            
            // Mostrar la vista
            this.showView(viewName);
            
            // Inicializar componentes específicos de la vista
            this.initializeView(viewName);
            
        } catch (error) {
            console.error('Error cargando vista:', error);
            console.log('Usando vista embebida como fallback para:', viewName);
            // Fallback: cargar vista embebida si fetch falla
            this.loadEmbeddedView(viewName);
        }
    }

    loadEmbeddedView(viewName) {
        console.log('Cargando vista embebida para:', viewName);
        // Vistas embebidas como fallback
        const embeddedViews = {
            'login': `
                <div class="login-screen" id="loginScreen">
                    <div class="login-container">
                        <!-- COLUMNA IZQUIERDA - FORMULARIO -->
                        <div class="login-form-section">
                            <!-- Header de la empresa -->
                            <div class="company-header">
                                <div class="company-logo">
                                    <i class="fas fa-building"></i>
                                </div>
                                <div class="company-details">
                                    <h1>Logo Empresa</h1>
                                    <p>Nombre de la Empresa</p>
                                </div>
                            </div>

                            <!-- Título de bienvenida -->
                            <div class="welcome-title">
                                <h2>Bienvenido</h2>
                                <p>Ingresa tus credenciales para acceder al sistema</p>
                            </div>

                            <!-- Mensaje de error -->
                            <div class="error-message" id="loginError"></div>

                            <!-- Formulario de login -->
                            <form id="loginForm" class="login-form">
                                <div class="form-group">
                                    <label for="username">Usuario</label>
                                    <div class="input-wrapper">
                                        <i class="fas fa-user input-icon"></i>
                                        <input type="text" id="username" class="form-control" placeholder="Ingresa tu usuario" required>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label for="password">Contraseña</label>
                                    <div class="input-wrapper">
                                        <i class="fas fa-lock input-icon"></i>
                                        <input type="password" id="password" class="form-control" placeholder="Ingresa tu contraseña" required>
                                        <i class="fas fa-eye toggle-password" id="togglePassword" onclick="togglePassword()"></i>
                                    </div>
                                </div>

                                <div class="forgot-password">
                                    <a href="#" onclick="return false;">¿Olvidaste tu contraseña?</a>
                                </div>

                                <button type="submit" class="btn-access">
                                    Iniciar Sesión
                                </button>
                            </form>

                            <!-- Mensaje de seguridad -->
                            <div class="security-message">
                                <p>Sistema seguro de gestión logística B2B</p>
                            </div>
                        </div>

                        <!-- COLUMNA DERECHA - INFORMACIÓN PROMOCIONAL -->
                        <div class="login-info-section">
                            <!-- Header de Silogtran -->
                            <div class="silogtran-header">
                                <div class="silogtran-logo">
                                    <div class="silogtran-icon">
                                        <i class="fas fa-box"></i>
                                    </div>
                                    <div class="silogtran-text">
                                        <h1>SILOGTRAN</h1>
                                        <p>by Colombia Software</p>
                                    </div>
                                </div>
                            </div>

                            <!-- Contenido principal -->
                            <div class="info-content">
                                <div class="info-headline">
                                    <h2>Integra la información básica con la operación de transporte</h2>
                                    <p>El manejo de terceros, el proceso de predespacho, la facturación y la operación nacional en un solo sistema de gestión.</p>
                                </div>

                                <!-- Tarjetas de características -->
                                <div class="feature-cards">
                                    <div class="feature-card">
                                        <div class="feature-icon">
                                            <i class="fas fa-truck"></i>
                                        </div>
                                        <div class="feature-title">Gestión de Flota</div>
                                        <div class="feature-description">Control total de vehículos</div>
                                    </div>
                                    <div class="feature-card">
                                        <div class="feature-icon">
                                            <i class="fas fa-shipping-fast"></i>
                                        </div>
                                        <div class="feature-title">Control de Envíos</div>
                                        <div class="feature-description">Seguimiento en tiempo real</div>
                                    </div>
                                    <div class="feature-card">
                                        <div class="feature-icon">
                                            <i class="fas fa-chart-bar"></i>
                                        </div>
                                        <div class="feature-title">Análisis en Tiempo Real</div>
                                        <div class="feature-description">Métricas y reportes</div>
                                    </div>
                                </div>
                            </div>

                            <!-- Certificaciones -->
                            <div class="certifications">
                                <div class="cert-badge">
                                    <i class="fas fa-star cert-icon"></i>
                                    ISO 9001
                                </div>
                                <div class="cert-badge">
                                    <i class="fas fa-star cert-icon"></i>
                                    ISO 27001
                                </div>
                                <div class="cert-badge">
                                    <i class="fas fa-shield-alt cert-icon"></i>
                                    BASC
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `,
            'centro-costo': `
                <div class="centro-costo-screen" id="centroCostoScreen">
                    <div class="centro-costo-container">
                        <div class="logo-container">
                            <div class="logo-large">LOGO EMPRESA CLIENTE</div>
                            <div class="logo-medium">LOGO SILOGTRAN</div>
                        </div>

                        <div class="welcome-message">
                            <h2>Bienvenido, <span id="welcomeUserName">Usuario</span></h2>
                            <p>Seleccione su centro de costo para continuar</p>
                        </div>

                        <div class="form-group">
                            <label for="centroCosto">Centro de Costo</label>
                            <div class="input-wrapper">
                                <i class="fas fa-building"></i>
                                <select id="centroCosto" class="form-control">
                                    <option value="bogota">Centro de Costo Bogotá</option>
                                    <option value="medellin">Centro de Costo Medellín</option>
                                    <option value="cali">Centro de Costo Cali</option>
                                    <option value="barranquilla">Centro de Costo Barranquilla</option>
                                </select>
                            </div>
                        </div>

                        <button class="btn btn-primary" onclick="mostrarDashboard()">
                            <i class="fas fa-arrow-right"></i> Continuar al Sistema
                        </button>

                        <button class="btn btn-secondary" onclick="cerrarSesion()">
                            <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
                        </button>
                    </div>
                </div>
            `
        };

        if (embeddedViews[viewName]) {
            console.log('Vista embebida encontrada para:', viewName);
            this.loadedViews.set(viewName, embeddedViews[viewName]);
            this.showView(viewName);
            this.initializeView(viewName);
        } else {
            console.error('Vista embebida no encontrada para:', viewName);
            this.showError('Vista no encontrada');
        }
    }

    showView(viewName) {
        console.log('Mostrando vista:', viewName);
        
        // Ocultar todas las vistas
        this.hideAllViews();
        
        // Mostrar la vista solicitada
        const viewContainer = document.getElementById('viewContainer');
        if (viewContainer) {
            const viewHtml = this.loadedViews.get(viewName);
            console.log('HTML de la vista:', viewHtml);
            viewContainer.innerHTML = viewHtml;
        }
        
        this.currentView = viewName;
    }

    hideAllViews() {
        const viewContainer = document.getElementById('viewContainer');
        if (viewContainer) {
            viewContainer.innerHTML = '';
        }
    }

    initializeView(viewName) {
        // Inicializaciones específicas por vista
        switch(viewName) {
            case 'login':
                this.initializeLogin();
                break;
            case 'centro-costo':
                this.initializeCentroCosto();
                break;
            case 'dashboard':
                this.initializeDashboard();
                break;
        }
    }

    initializeLogin() {
        // Configurar formulario de login
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.validateLogin();
            });
        }

        // Configurar toggle de contraseña
        const togglePassword = document.getElementById('togglePassword');
        if (togglePassword) {
            togglePassword.addEventListener('click', this.togglePassword);
        }
    }

    initializeCentroCosto() {
        // Actualizar nombre de usuario si está disponible
        const welcomeUserName = document.getElementById('welcomeUserName');
        if (welcomeUserName && window.currentUser) {
            welcomeUserName.textContent = window.currentUser;
        }

        // Configurar selector de centro de costo
        const centroCostoSelect = document.getElementById('centroCosto');
        if (centroCostoSelect) {
            centroCostoSelect.addEventListener('change', function() {
                // Lógica adicional si es necesaria
            });
        }
    }

    initializeDashboard() {
        // Actualizar nombre de usuario si está disponible
        const dashboardUserName = document.getElementById('dashboardUserName');
        const nombreUsuarioHeader = document.getElementById('nombreUsuarioHeader');
        const userAvatar = document.querySelector('.user-avatar');

        if (window.currentUser) {
            if (dashboardUserName) dashboardUserName.textContent = window.currentUser;
            if (nombreUsuarioHeader) nombreUsuarioHeader.textContent = window.currentUser;
            if (userAvatar) {
                const iniciales = window.currentUser.split(' ').map(n => n.charAt(0).toUpperCase()).join('').substring(0, 2);
                userAvatar.textContent = iniciales;
            }
        }

        // Actualizar centro de costo si está disponible
        const currentCentroCostoDisplay = document.getElementById('currentCentroCosto');
        if (currentCentroCostoDisplay && window.currentCentroCosto) {
            // Mapear el valor del centro de costo al texto
            const centroCostoMap = {
                'bogota': 'Bogotá',
                'medellin': 'Medellín',
                'cali': 'Cali',
                'barranquilla': 'Barranquilla'
            };
            currentCentroCostoDisplay.textContent = centroCostoMap[window.currentCentroCosto] || 'Bogotá';
        }

        // Configurar sidebar y otros elementos del dashboard
        const sidebar = document.getElementById('sidebar');
        if (sidebar) {
            // Configurar responsive sidebar
            if (window.innerWidth <= 1024) {
                sidebar.classList.add('collapsed');
            }
        }

        // Configurar menús desplegables
        this.setupDropdownMenus();
    }

    setupDropdownMenus() {
        // Configurar submenús del sidebar
        const menuLinks = document.querySelectorAll('.menu-link[onclick*="toggleSubmenu"]');
        menuLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const submenuId = link.getAttribute('onclick').match(/'([^']+)'/)[1];
                this.toggleSubmenu(submenuId);
            });
        });

        // Configurar dropdown de usuario
        const userMenu = document.querySelector('.user-menu');
        if (userMenu) {
            userMenu.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleUserDropdown();
            });
        }

        // Cerrar dropdowns al hacer clic fuera
        document.addEventListener('click', () => {
            this.closeAllDropdowns();
        });
    }

    validateLogin() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('loginError');

        if (!username || !password) {
            if (errorDiv) {
                errorDiv.textContent = 'Por favor complete todos los campos';
                errorDiv.style.display = 'block';
            }
            return;
        }

        // Usar el nombre ingresado como nombre de usuario
        window.currentUser = username;
        
        // Limpiar mensaje de error si existe
        if (errorDiv) {
            errorDiv.style.display = 'none';
        }
        
        // Cargar la vista de centro de costo
        this.loadView('centro-costo');
        this.showToast('Inicio de sesión exitoso', 'success');
    }

    togglePassword() {
        const passwordInput = document.getElementById('password');
        const toggleIcon = document.getElementById('togglePassword');
        
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            toggleIcon.classList.remove('fa-eye');
            toggleIcon.classList.add('fa-eye-slash');
        } else {
            passwordInput.type = 'password';
            toggleIcon.classList.remove('fa-eye-slash');
            toggleIcon.classList.add('fa-eye');
        }
    }

    toggleSubmenu(menuId) {
        const submenu = document.getElementById('submenu-' + menuId);
        const menuLink = submenu ? submenu.previousElementSibling : null;
        
        if (!submenu || !menuLink) return;
        
        // Cerrar otros submenús
        const allSubmenus = document.querySelectorAll('.submenu');
        const allMenuLinks = document.querySelectorAll('.menu-link');
        
        allSubmenus.forEach(sub => {
            if (sub !== submenu) {
                sub.classList.remove('active');
            }
        });
        
        allMenuLinks.forEach(link => {
            if (link !== menuLink) {
                link.classList.remove('expanded');
            }
        });
        
        // Toggle el submenú actual
        submenu.classList.toggle('active');
        menuLink.classList.toggle('expanded');
    }

    toggleUserDropdown() {
        const dropdown = document.getElementById('userDropdown');
        if (dropdown) {
            dropdown.classList.toggle('active');
        }
    }

    closeAllDropdowns() {
        const dropdowns = document.querySelectorAll('.user-dropdown, .submenu');
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }

    showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const icon = type === 'success' ? 'fa-check-circle' : 
                    type === 'error' ? 'fa-times-circle' : 'fa-info-circle';
        
        toast.innerHTML = `
            <div class="toast-icon">
                <i class="fas ${icon}"></i>
            </div>
            <div class="toast-content">
                <div class="toast-title">${type === 'success' ? 'Éxito' : type === 'error' ? 'Error' : 'Información'}</div>
                <div class="toast-message">${message}</div>
            </div>
        `;

        container.appendChild(toast);

        // Mostrar toast
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);

        // Auto-remover después de 3 segundos
        setTimeout(() => {
            toast.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => {
                if (container.contains(toast)) {
                    container.removeChild(toast);
                }
            }, 300);
        }, 3000);
    }

    showError(message) {
        const container = document.getElementById('viewContainer');
        if (container) {
            container.innerHTML = `
                <div style="display: flex; align-items: center; justify-content: center; min-height: 100vh; background: var(--color-background);">
                    <div style="text-align: center; padding: 2rem; background: var(--color-card); border-radius: var(--radius-lg); box-shadow: var(--shadow-lg);">
                        <i class="fas fa-exclamation-triangle" style="font-size: 3rem; color: var(--color-danger); margin-bottom: 1rem;"></i>
                        <h2 style="color: var(--color-text); margin-bottom: 1rem;">Error</h2>
                        <p style="color: var(--color-text-light); margin-bottom: 2rem;">${message}</p>
                        <button onclick="location.reload()" class="btn btn-primary">
                            <i class="fas fa-refresh"></i> Recargar Página
                        </button>
                    </div>
                </div>
            `;
        }
    }
}

// Instancia global del cargador de vistas
window.viewLoader = new ViewLoader();

// Funciones globales para compatibilidad
function mostrarLogin() {
    window.viewLoader.loadView('login');
}

function mostrarCentroCosto() {
    window.viewLoader.loadView('centro-costo');
}

function mostrarDashboard() {
    const centroCostoSelect = document.getElementById('centroCosto');
    if (centroCostoSelect) {
        const centroCostoText = centroCostoSelect.options[centroCostoSelect.selectedIndex].text;
        window.currentCentroCosto = centroCostoSelect.value;
        
        // Actualizar el centro de costo en el dashboard si ya está cargado
        const currentCentroCostoDisplay = document.getElementById('currentCentroCosto');
        if (currentCentroCostoDisplay) {
            currentCentroCostoDisplay.textContent = centroCostoText.replace('Centro de Costo ', '');
        }
    }
    
    window.viewLoader.loadView('dashboard');
    window.viewLoader.showToast('Bienvenido al sistema SILOGTRAN', 'success');
}

function cerrarSesion() {
    window.currentUser = null;
    window.currentCentroCosto = 'bogota';
    window.viewLoader.loadView('login');
    window.viewLoader.showToast('Sesión cerrada exitosamente', 'info');
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.toggle('collapsed');
        
        // En móvil, usar clase 'active' en lugar de 'collapsed'
        if (window.innerWidth <= 1024) {
            sidebar.classList.toggle('active');
        }
    }
}

function toggleSubmenu(menuId) {
    window.viewLoader.toggleSubmenu(menuId);
}

function toggleUserDropdown() {
    window.viewLoader.toggleUserDropdown();
}

function cambiarCentroCosto() {
    // Implementar lógica para cambiar centro de costo
    window.viewLoader.showToast('Función de cambio de centro de costo', 'info');
}

export type Language = 
  | 'html' 
  | 'xhtml'
  | 'markdown' 
  | 'xml' 
  | 'json' 
  | 'yaml' 
  | 'javascript' 
  | 'typescript'
  | 'python'
  | 'css' 
  | 'svg' 
  | 'xml-xsl'
  | 'xslt'
  | 'mathml'
  | 'smil'
  | 'xforms'
  | 'xinclude'
  | 'php'
  | 'wasm'
  | 'rss'
  | 'atom'
  | 'rdf';

export interface EditorTemplate {
  label: string;
  value: string;
  language: Language;
}

export const TEMPLATES: Record<Language, string> = {
  html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NexusOS Dashboard</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700&display=swap');
        :root { --primary: #6366f1; }
        body { font-family: 'Outfit', sans-serif; }
        .glass { background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(10px); }
        .card-hover { transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); }
        .card-hover:hover { transform: translateY(-5px); box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1); }
    </style>
</head>
<body class="bg-slate-50 min-h-screen">
    <div id="app"></div>

    <script type="text/javascript">
        const app = document.getElementById('app');
        app.innerHTML = \`
            <div class="flex h-screen overflow-hidden">
                <!-- Sidebar -->
                <aside class="w-64 bg-white border-r border-slate-200 hidden lg:flex flex-col">
                    <div class="p-6 flex items-center gap-3">
                        <div class="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                            <i class="fas fa-bolt"></i>
                        </div>
                        <span class="font-bold text-slate-900 text-xl tracking-tight">NexusOS</span>
                    </div>
                    <nav class="flex-1 px-4 space-y-1">
                        \${['Dashboard', 'Analytics', 'Projects', 'Team', 'Settings'].map((item, i) => \`
                            <a href="#" class="flex items-center gap-3 px-4 py-3 rounded-xl \${i === 0 ? 'bg-indigo-50 text-indigo-600' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'} transition-all font-medium">
                                <i class="fas fa-\${['home', 'chart-pie', 'folder', 'users', 'cog'][i]} w-5 text-center"></i>
                                \${item}
                            </a>
                        \`).join('')}
                    </nav>
                    <div class="p-6 border-t border-slate-100">
                        <div class="bg-slate-900 rounded-2xl p-4 text-white">
                            <p class="text-xs text-slate-400 mb-2">Storage Used</p>
                            <div class="w-full bg-slate-700 h-1.5 rounded-full mb-2">
                                <div class="bg-indigo-500 h-full rounded-full w-3/4"></div>
                            </div>
                            <p class="text-xs font-medium">75% of 10GB</p>
                        </div>
                    </div>
                </aside>

                <!-- Main Content -->
                <main class="flex-1 overflow-y-auto">
                    <header class="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-slate-200 px-8 py-4 flex justify-between items-center">
                        <div class="flex items-center gap-4">
                            <button class="lg:hidden p-2 text-slate-500"><i class="fas fa-bars"></i></button>
                            <h2 class="text-lg font-bold text-slate-900">Overview</h2>
                        </div>
                        <div class="flex items-center gap-4">
                            <div class="relative hidden md:block">
                                <i class="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
                                <input type="text" placeholder="Search..." class="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 w-64 transition-all">
                            </div>
                            <button class="p-2 text-slate-400 hover:text-indigo-600 transition-colors relative">
                                <i class="fas fa-bell"></i>
                                <span class="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
                            </button>
                            <div class="w-10 h-10 rounded-full bg-indigo-100 border-2 border-white shadow-sm overflow-hidden">
                                <img src="https://picsum.photos/seed/user/100" alt="Avatar">
                            </div>
                        </div>
                    </header>

                    <div class="p-8 max-w-7xl mx-auto">
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                            \${[
                                { label: 'Revenue', value: '$45,231', trend: '+12%', icon: 'fa-dollar-sign', color: 'bg-emerald-500' },
                                { label: 'Active Users', value: '2,405', trend: '+18%', icon: 'fa-users', color: 'bg-indigo-500' },
                                { label: 'New Leads', value: '142', trend: '-3%', icon: 'fa-user-plus', color: 'bg-amber-500' },
                                { label: 'Conversion', value: '4.2%', trend: '+0.5%', icon: 'fa-chart-line', color: 'bg-rose-500' }
                            ].map(stat => \`
                                <div class="bg-white p-6 rounded-3xl border border-slate-200 card-hover">
                                    <div class="flex justify-between items-start mb-4">
                                        <div class="w-12 h-12 \${stat.color} rounded-2xl flex items-center justify-center text-white shadow-lg shadow-\${stat.color.split('-')[1]}-200">
                                            <i class="fas \${stat.icon} text-xl"></i>
                                        </div>
                                        <span class="text-\${stat.trend.startsWith('+') ? 'emerald' : 'rose'}-500 text-xs font-bold px-2 py-1 bg-slate-50 rounded-lg border border-slate-100">
                                            \${stat.trend}
                                        </span>
                                    </div>
                                    <h3 class="text-slate-500 text-sm font-semibold mb-1">\${stat.label}</h3>
                                    <p class="text-3xl font-bold text-slate-900 tracking-tight">\${stat.value}</p>
                                </div>
                            \`).join('')}
                        </div>

                        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div class="lg:col-span-2 space-y-8">
                                <div class="bg-white rounded-3xl border border-slate-200 overflow-hidden">
                                    <div class="px-8 py-6 border-b border-slate-100 flex justify-between items-center">
                                        <h3 class="font-bold text-slate-900 text-lg">Project Performance</h3>
                                        <select class="text-sm border-none bg-slate-50 rounded-lg px-3 py-1 font-medium text-slate-600">
                                            <option>Last 7 days</option>
                                            <option>Last 30 days</option>
                                        </select>
                                    </div>
                                    <div class="p-8 h-64 flex items-end justify-between gap-2">
                                        \${[40, 70, 45, 90, 65, 80, 55].map(h => \`
                                            <div class="w-full bg-indigo-50 rounded-t-xl relative group">
                                                <div class="absolute bottom-0 left-0 right-0 bg-indigo-500 rounded-t-xl transition-all duration-500 group-hover:bg-indigo-600" style="height: \${h}%"></div>
                                            </div>
                                        \`).join('')}
                                    </div>
                                </div>

                                <div class="bg-white rounded-3xl border border-slate-200 p-8">
                                    <h3 class="font-bold text-slate-900 text-lg mb-6">Recent Transactions</h3>
                                    <div class="space-y-6">
                                        \${[1, 2, 3].map(i => \`
                                            <div class="flex items-center justify-between group cursor-pointer">
                                                <div class="flex items-center gap-4">
                                                    <div class="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                                                        <i class="fas fa-shopping-bag"></i>
                                                    </div>
                                                    <div>
                                                        <p class="font-bold text-slate-900">Order #\${8230 + i}</p>
                                                        <p class="text-sm text-slate-500">2 hours ago • Paid via Stripe</p>
                                                    </div>
                                                </div>
                                                <div class="text-right">
                                                    <p class="font-bold text-slate-900">+$129.00</p>
                                                    <p class="text-xs text-emerald-500 font-bold uppercase tracking-wider">Completed</p>
                                                </div>
                                            </div>
                                        \`).join('')}
                                    </div>
                                </div>
                            </div>

                            <div class="space-y-8">
                                <div class="bg-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-200">
                                    <div class="relative z-10">
                                        <h3 class="text-2xl font-bold mb-4 leading-tight">Unlock Advanced Insights</h3>
                                        <p class="text-indigo-100 mb-8 leading-relaxed opacity-90">Get real-time alerts and detailed reports for your entire team.</p>
                                        <button class="w-full py-4 bg-white text-indigo-600 rounded-2xl font-bold hover:bg-indigo-50 transition-all shadow-xl">Upgrade to Pro</button>
                                    </div>
                                    <div class="absolute -bottom-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
                                    <div class="absolute -top-10 -left-10 w-48 h-48 bg-indigo-400/20 rounded-full blur-3xl"></div>
                                </div>

                                <div class="bg-white rounded-3xl border border-slate-200 p-8">
                                    <h3 class="font-bold text-slate-900 text-lg mb-6">Quick Actions</h3>
                                    <div class="grid grid-cols-2 gap-4">
                                        \${['Add User', 'New Project', 'Invoices', 'Support'].map((action, i) => \`
                                            <button class="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50 hover:text-indigo-600 transition-all border border-transparent hover:border-indigo-100">
                                                <i class="fas fa-\${['user-plus', 'plus-circle', 'file-invoice', 'headset'][i]} text-xl mb-2"></i>
                                                <span class="text-xs font-bold">\${action}</span>
                                            </button>
                                        \`).join('')}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        \`;
    </script>
</body>
</html>`,
  xhtml: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en">
<head>
    <title>XHTML 1.1 Strict Template</title>
    <style type="text/css">
        body {
            font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f0f2f5;
            color: #1c1e21;
            line-height: 1.6;
            margin: 0;
            padding: 40px;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: #fff;
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        h1 { color: #1877f2; border-bottom: 2px solid #e4e6eb; padding-bottom: 10px; }
        p { margin-bottom: 20px; }
        .footer { margin-top: 40px; font-size: 0.8em; color: #65676b; text-align: center; }
        ul { padding-left: 20px; }
        li { margin-bottom: 10px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>XHTML 1.1 Strict Document</h1>
        <p>This document adheres to the <strong>XHTML 1.1</strong> specification, which is a reformulation of HTML 4 as an XML application.</p>
        
        <h2>Key Differences from HTML</h2>
        <ul>
            <li>Documents must be well-formed XML.</li>
            <li>All elements must be closed (e.g., &lt;br /&gt;).</li>
            <li>Elements and attributes must be in lowercase.</li>
            <li>Attribute values must be enclosed in quotes.</li>
        </ul>

        <p>XHTML provides a more structured and predictable way to write web content, making it easier for automated tools to parse and process.</p>

        <div class="footer">
            <p>Generated by CodeCraft Playground &bull; 2026</p>
        </div>
    </div>
</body>
</html>`,
  markdown: `# 🚀 CodeCraft Ultimate Markdown
> The professional environment for technical documentation and creative writing.

## 🛠️ Advanced Features
- **GitHub Flavored Markdown** (GFM) support
- **Syntax Highlighting** for 20+ languages
- **Live Synchronization** with the editor

### 📊 Data Representation
| Feature | Status | Priority |
| :--- | :---: | :--- |
| Multi-tab Support | ✅ | High |
| Mobile Optimization | ✅ | High |
| Python Integration | ✅ | Medium |

### 💻 Code Snippet Example
\`\`\`typescript
interface Developer {
  name: string;
  skills: string[];
  isCoffeePowered: boolean;
}

const me: Developer = {
  name: "Adam",
  skills: ["React", "TypeScript", "Node.js"],
  isCoffeePowered: true
};
\`\`\`

### 📝 Task List
- [x] Implement resizable panels
- [x] Add advanced XML support
- [ ] Integrate WASM execution engine

---
*Created with ❤️ by CodeCraft Labs*`,
  xml: `<?xml version="1.0" encoding="UTF-8"?>
<system_config version="3.0">
  <environment name="production">
    <server_cluster id="CL-092">
      <node id="N-1" status="active">
        <specs>
          <cpu architecture="arm64">16-core</cpu>
          <memory unit="GB">64</memory>
          <storage type="nvme" unit="TB">2</storage>
        </specs>
        <network>
          <ip_address>10.0.0.14</ip_address>
          <bandwidth unit="Gbps">10</bandwidth>
        </network>
      </node>
      <node id="N-2" status="standby">
        <specs>
          <cpu architecture="arm64">16-core</cpu>
          <memory unit="GB">64</memory>
        </specs>
      </node>
    </server_cluster>
    
    <security_policy>
      <firewall_enabled>true</firewall_enabled>
      <allowed_ports>
        <port>80</port>
        <port>443</port>
        <port>22</port>
      </allowed_ports>
      <encryption_level>AES-256-GCM</encryption_level>
    </security_policy>
  </environment>
</system_config>`,
  json: `{
  "project": "CodeCraft Explorer",
  "version": "3.5.0",
  "author": {
    "name": "Adam Elfaqir",
    "role": "Lead Architect",
    "links": {
      "github": "https://github.com/codecraft",
      "website": "https://codecraft.io"
    }
  },
  "capabilities": [
    {
      "id": "transpilation",
      "engine": "Sucrase",
      "supported": ["TypeScript", "JSX", "Flow"]
    },
    {
      "id": "rendering",
      "engine": "React 18",
      "features": ["Concurrent Mode", "Suspense"]
    }
  ],
  "config": {
    "autoSave": true,
    "theme": "nebula-dark",
    "plugins": {
      "linter": "eslint-v8",
      "formatter": "prettier-v3"
    }
  }
}`,
  yaml: `project: CodeCraft Explorer
version: 3.5.0
author:
  name: Adam Elfaqir
  role: Lead Architect
  links:
    github: https://github.com/codecraft
    website: https://codecraft.io
capabilities:
  - id: transpilation
    engine: Sucrase
    supported:
      - TypeScript
      - JSX
      - Flow
  - id: rendering
    engine: React 18
    features:
      - Concurrent Mode
      - Suspense
config:
  autoSave: true
  theme: nebula-dark
  plugins:
    linter: eslint-v8
    formatter: prettier-v3`,
  javascript: `/**
 * 🎨 Interactive Particle System
 * Move your mouse (or touch) to interact!
 */

const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
document.body.appendChild(canvas);
document.body.style.margin = '0';
document.body.style.overflow = 'hidden';
document.body.style.background = '#020617';

let width, height;
let particles = [];
const particleCount = 100;
const mouse = { x: null, y: null, radius: 150 };

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
window.addEventListener('mousemove', (e) => {
    mouse.x = e.x;
    mouse.y = e.y;
});

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.color = \`hsl(\${Math.random() * 60 + 200}, 70%, 60%)\`;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > width || this.x < 0) this.speedX *= -1;
        if (this.y > height || this.y < 0) this.speedY *= -1;

        // Mouse interaction
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
            const force = (mouse.radius - distance) / mouse.radius;
            this.x -= dx * force * 0.05;
            this.y -= dy * force * 0.05;
        }
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    resize();
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.fillStyle = 'rgba(2, 6, 23, 0.1)';
    ctx.fillRect(0, 0, width, height);
    
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    
    requestAnimationFrame(animate);
}

init();
animate();`,
  typescript: `/**
 * 🛡️ Advanced TypeScript Architecture
 * Demonstrating: Generics, Decorators (simulated), and Strict Typing
 */

type Role = 'admin' | 'editor' | 'viewer';

interface Entity {
    id: string;
    createdAt: Date;
}

interface User extends Entity {
    name: string;
    email: string;
    role: Role;
}

// Generic Repository Pattern
class Repository<T extends Entity> {
    private items: T[] = [];

    add(item: T): void {
        this.items.push(item);
        console.log(\`[Repo] Added \${item.id}\`);
    }

    findById(id: string): T | undefined {
        return this.items.find(i => i.id === id);
    }

    getAll(): T[] {
        return [...this.items];
    }
}

// Simulated Service
class UserService {
    constructor(private repo: Repository<User>) {}

    async createUser(name: string, email: string, role: Role): Promise<User> {
        const newUser: User = {
            id: Math.random().toString(36).substr(2, 9),
            name,
            email,
            role,
            createdAt: new Date()
        };
        
        this.repo.add(newUser);
        return newUser;
    }
}

// UI Rendering Logic
const renderUI = (users: User[]) => {
    document.body.style.background = '#0f172a';
    document.body.style.color = '#f8fafc';
    document.body.style.fontFamily = 'system-ui, sans-serif';
    document.body.style.padding = '40px';

    document.body.innerHTML = \`
        <h1 style="font-size: 2rem; font-weight: 800; margin-bottom: 24px; color: #818cf8;">Team Directory</h1>
        <div style="display: grid; gap: 16px; max-width: 600px;">
            \${users.map(u => \`
                <div style="background: #1e293b; padding: 20px; border-radius: 16px; border: 1px solid #334155;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <h3 style="margin: 0; font-size: 1.1rem;">\${u.name}</h3>
                        <span style="font-size: 0.7rem; font-weight: 700; text-transform: uppercase; background: #312e81; color: #a5b4fc; padding: 4px 8px; border-radius: 6px;">\${u.role}</span>
                    </div>
                    <p style="margin: 4px 0 0; color: #94a3b8; font-size: 0.9rem;">\${u.email}</p>
                </div>
            \`).join('')}
        </div>
    \`;
};

// Application Bootstrap
const bootstrap = async () => {
    const repo = new Repository<User>();
    const service = new UserService(repo);

    await service.createUser("Adam Elfaqir", "adam@codecraft.io", "admin");
    await service.createUser("Sarah Chen", "sarah@nexus.dev", "editor");
    await service.createUser("Marcus Aurelius", "marcus@rome.gov", "viewer");

    renderUI(repo.getAll());
};

bootstrap();`,
  python: `# 🐍 Simple Python Logic
# Note: This is a static preview of Python code.

def calculate_fibonacci(n):
    """Generate a Fibonacci sequence up to n."""
    sequence = [0, 1]
    while len(sequence) < n:
        sequence.append(sequence[-1] + sequence[-2])
    return sequence

class Developer:
    def __init__(self, name, languages):
        self.name = name
        self.languages = languages
    
    def greet(self):
        langs = ", ".join(self.languages)
        return f"Hi, I'm {self.name}. I code in {langs}."

# Main Execution
dev = Developer("Adam", ["Python", "TypeScript", "Rust"])
fib_sequence = calculate_fibonacci(10)

print(dev.greet())
print(f"Fibonacci Sequence: {fib_sequence}")

# In this playground, Python is rendered as highlighted code.
`,
  css: `/* 🎨 Modern Glassmorphism & Animations */
:root {
    --primary: #6366f1;
    --secondary: #ec4899;
    --bg: #020617;
}

body {
    background: var(--bg);
    height: 100vh;
    margin: 0;
    display: grid;
    place-items: center;
    font-family: 'Outfit', sans-serif;
    overflow: hidden;
}

.blob {
    position: absolute;
    width: 500px;
    height: 500px;
    background: linear-gradient(45deg, var(--primary), var(--secondary));
    filter: blur(80px);
    border-radius: 50%;
    opacity: 0.2;
    animation: move 20s infinite alternate;
    z-index: -1;
}

@keyframes move {
    from { transform: translate(-20%, -20%) rotate(0deg); }
    to { transform: translate(20%, 20%) rotate(360deg); }
}

.card {
    width: 350px;
    padding: 3rem;
    background: rgba(255, 255, 255, 0.03);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 32px;
    color: white;
    text-align: center;
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    transition: 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.card:hover {
    transform: scale(1.02) translateY(-10px);
    border-color: rgba(255, 255, 255, 0.2);
    background: rgba(255, 255, 255, 0.05);
}

.icon {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    border-radius: 24px;
    margin: 0 auto 2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    box-shadow: 0 10px 20px rgba(99, 102, 241, 0.3);
}

h2 { margin: 0; font-size: 1.8rem; font-weight: 800; letter-spacing: -0.02em; }
p { color: #94a3b8; font-size: 1rem; margin: 0.75rem 0 2rem; line-height: 1.6; }

.btn {
    background: white;
    color: var(--bg);
    border: none;
    padding: 1rem 2rem;
    border-radius: 16px;
    font-weight: 700;
    cursor: pointer;
    width: 100%;
    transition: 0.3s;
}

.btn:hover {
    background: var(--primary);
    color: white;
    transform: scale(0.98);
}`,
  svg: `<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="grad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
      <stop offset="0%" style="stop-color:#818cf8;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#4f46e5;stop-opacity:1" />
    </radialGradient>
    <filter id="shadow">
      <feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.3"/>
    </filter>
  </defs>

  <rect width="100%" height="100%" fill="#0f172a" />
  
  <g filter="url(#shadow)">
    <circle cx="200" cy="200" r="80" fill="url(#grad)">
      <animate attributeName="r" values="80;90;80" dur="4s" repeatCount="indefinite" />
    </circle>
    
    <path d="M160 200 L240 200 M200 160 L200 240" stroke="white" stroke-width="8" stroke-linecap="round">
      <animateTransform attributeName="transform" type="rotate" from="0 200 200" to="360 200 200" dur="10s" repeatCount="indefinite" />
    </path>
  </g>

  <text x="50%" y="340" text-anchor="middle" fill="#94a3b8" font-family="Outfit, sans-serif" font-size="14" font-weight="600" letter-spacing="4">
    SYSTEM ACTIVE
  </text>
</svg>`,
  'xml-xsl': `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="#stylesheet"?>
<catalog>
  <book id="B001">
    <title>Clean Code</title>
    <author>Robert C. Martin</author>
    <category>Engineering</category>
    <rating>4.9</rating>
  </book>
  <book id="B002">
    <title>The Pragmatic Programmer</title>
    <author>Andrew Hunt</author>
    <category>Engineering</category>
    <rating>4.8</rating>
  </book>

  <xsl:stylesheet id="stylesheet" version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    <xsl:template match="/">
      <html>
        <body style="font-family: 'Outfit', sans-serif; background: #f8fafc; padding: 40px;">
          <div style="max-width: 600px; margin: 0 auto;">
            <h1 style="color: #1e293b; margin-bottom: 32px;">Technical Library</h1>
            <xsl:for-each select="catalog/book">
              <div style="background: white; padding: 24px; border-radius: 20px; margin-bottom: 16px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); border: 1px solid #e2e8f0;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <h3 style="margin: 0; color: #4f46e5;"><xsl:value-of select="title"/></h3>
                  <span style="background: #f1f5f9; padding: 4px 12px; border-radius: 99px; font-size: 12px; font-weight: bold; color: #64748b;">
                    ★ <xsl:value-of select="rating"/>
                  </span>
                </div>
                <p style="margin: 8px 0 0; color: #64748b; font-size: 14px;">By <xsl:value-of select="author"/></p>
              </div>
            </xsl:for-each>
          </div>
        </body>
      </html>
    </xsl:template>
  </xsl:stylesheet>
</catalog>`,
  xslt: `<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:template match="/">
    <html>
      <head>
        <title>XSLT Transformation</title>
      </head>
      <body style="font-family: system-ui; padding: 2rem; background: #0f172a; color: white;">
        <div style="max-width: 500px; border: 1px solid #334155; padding: 2rem; border-radius: 1rem;">
          <h2 style="color: #818cf8; margin-top: 0;">XSLT Processor</h2>
          <p style="color: #94a3b8;">This mode is for writing pure XSLT stylesheets.</p>
          <div style="background: #1e293b; padding: 1rem; border-radius: 0.5rem; border-left: 4px solid #818cf8;">
             <em>Note: Use 'XML + XSL' mode for combined live previews.</em>
          </div>
        </div>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>`,
  mathml: `<!-- 📐 MathML: Advanced Mathematical Expressions -->
<div style="padding: 60px; font-family: 'Outfit', sans-serif; text-align: center; background: white; min-height: 100vh;">
  <h2 style="color: #1e293b; margin-bottom: 60px; font-weight: 800; letter-spacing: -0.02em;">Mathematical Notation</h2>
  
  <!-- Quadratic Formula -->
  <div style="margin-bottom: 80px; background: #f8fafc; padding: 40px; border-radius: 32px; border: 1px solid #e2e8f0;">
    <p style="color: #64748b; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 24px;">Quadratic Formula</p>
    <math xmlns="http://www.w3.org/1998/Math/MathML" display="block" style="font-size: 32px; color: #4f46e5;">
      <mrow>
        <mi>x</mi>
        <mo>=</mo>
        <mfrac>
          <mrow>
            <mo>&#x2212;</mo>
            <mi>b</mi>
            <mo>&#x00B1;</mo>
            <msqrt>
              <mrow>
                <msup>
                  <mi>b</mi>
                  <mn>2</mn>
                </msup>
                <mo>&#x2212;</mo>
                <mn>4</mn>
                <mi>a</mi>
                <mi>c</mi>
              </mrow>
            </msqrt>
          </mrow>
          <mrow>
            <mn>2</mn>
            <mi>a</mi>
          </mrow>
        </mfrac>
      </mrow>
    </math>
  </div>

  <!-- Integral Calculus -->
  <div style="margin-bottom: 80px; background: #f8fafc; padding: 40px; border-radius: 32px; border: 1px solid #e2e8f0;">
    <p style="color: #64748b; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 24px;">Definite Integral</p>
    <math xmlns="http://www.w3.org/1998/Math/MathML" display="block" style="font-size: 32px; color: #059669;">
      <mrow>
        <msubsup>
          <mo>&#x222B;</mo>
          <mi>a</mi>
          <mi>b</mi>
        </msubsup>
        <mrow>
          <mi>f</mi>
          <mo stretchy="false">(</mo>
          <mi>x</mi>
          <mo stretchy="false">)</mo>
        </mrow>
        <mi>d</mi>
        <mi>x</mi>
        <mo>=</mo>
        <mi>F</mi>
        <mo stretchy="false">(</mo>
        <mi>b</mi>
        <mo stretchy="false">)</mo>
        <mo>&#x2212;</mo>
        <mi>F</mi>
        <mo stretchy="false">(</mo>
        <mi>a</mi>
        <mo stretchy="false">)</mo>
      </mrow>
    </math>
  </div>
</div>`,
  smil: `<!-- SMIL: Synchronized Multimedia Integration Language -->
<smil xmlns="http://www.w3.org/ns/SMIL" version="3.0" baseProfile="Language">
  <head>
    <layout>
      <root-layout width="600" height="400" backgroundColor="#0f172a" />
      <region id="video" top="20" left="20" width="560" height="300" />
      <region id="caption" top="340" left="20" width="560" height="40" />
    </layout>
  </head>
  <body>
    <par>
      <video src="https://www.w3schools.com/html/mov_bbb.mp4" region="video" dur="10s" />
      <text src="data:text/plain,Big Buck Bunny - Open Movie Project" region="caption" begin="0s" dur="10s" />
    </par>
  </body>
</smil>`,
  xforms: `<!-- XForms: Next Generation Web Forms -->
<h:html xmlns:h="http://www.w3.org/1999/xhtml"
        xmlns:xf="http://www.w3.org/2002/xforms">
  <h:head>
    <h:title>Nexus Cloud Registration</h:title>
    <xf:model>
      <xf:instance>
        <user xmlns="">
          <profile>
            <name/>
            <email/>
            <tier>pro</tier>
          </profile>
        </user>
      </xf:instance>
      <xf:submission id="reg" action="/api/v1/register" method="post"/>
    </xf:model>
  </h:head>
  <h:body style="font-family: sans-serif; padding: 40px;">
    <h:h2>Cloud Registration</h:h2>
    <xf:input ref="profile/name">
      <xf:label>Full Name: </xf:label>
    </xf:input>
    <xf:input ref="profile/email">
      <xf:label>Email Address: </xf:label>
    </xf:input>
    <xf:select1 ref="profile/tier">
      <xf:label>Subscription Tier: </xf:label>
      <xf:item><xf:label>Free</xf:label><xf:value>free</xf:value></xf:item>
      <xf:item><xf:label>Pro</xf:label><xf:value>pro</xf:value></xf:item>
      <xf:item><xf:label>Enterprise</xf:label><xf:value>ent</xf:value></xf:item>
    </xf:select1>
    <xf:submit submission="reg">
      <xf:label>Create Account</xf:label>
    </xf:submit>
  </h:body>
</h:html>`,
  xinclude: `<!-- XInclude: XML Inclusions -->
<document xmlns:xi="http://www.w3.org/2001/XInclude">
  <metadata>
    <title>System Architecture v4</title>
    <xi:include href="common/authors.xml" />
  </metadata>
  
  <section id="intro">
    <title>Introduction</title>
    <xi:include href="sections/intro_content.xml">
      <xi:fallback>
        <error>Failed to load introduction content. Please check common/fallback.xml</error>
      </xi:fallback>
    </xi:include>
  </section>

  <section id="api">
    <title>API Specification</title>
    <xi:include href="specs/v2_api.json" parse="text" />
  </section>
</document>`,
  php: `<?php
/**
 * 🐘 PHP Advanced Structure
 * Demonstrating: Namespaces, Classes, and Type Hinting
 */

namespace Nexus\\Core;

interface Renderable {
    public function render(): string;
}

class Dashboard implements Renderable {
    private array $widgets = [];

    public function addWidget(string $name, string $type): void {
        $this->widgets[] = [
            'name' => $name,
            'type' => $type,
            'timestamp' => time()
        ];
    }

    public function render(): string {
        $output = "<h1>Nexus Dashboard</h1>";
        foreach ($this->widgets as $w) {
            $output .= "<div>Widget: {$w['name']} ({$w['type']})</div>";
        }
        return $output;
    }
}

$dash = new Dashboard();
$dash->addWidget("Traffic", "Chart");
echo $dash->render();
?>

<div style="font-family: 'Outfit', sans-serif; padding: 40px; background: #0f172a; color: white; border-radius: 24px;">
    <h2 style="color: #777bb4; margin-top: 0;">PHP Static Preview</h2>
    <p style="color: #94a3b8; font-size: 14px;">This panel shows a static representation of your PHP structure.</p>
    <div style="background: #1e293b; padding: 20px; border-radius: 16px; border-left: 4px solid #777bb4;">
        <code><?php echo "NexusOS v3.0 Active"; ?></code>
    </div>
</div>`,
  wasm: `(module
  ;; ⚙️ WebAssembly Text Format (WAT)
  ;; High-performance addition function
  (func $add (param $a i32) (param $b i32) (result i32)
    local.get $a
    local.get $b
    i32.add)
  
  (export "add" (func $add))

  ;; Memory management example
  (memory (export "mem") 1)
  (data (i32.const 0) "CodeCraft WASM")
  
  (func $main (result i32)
    i32.const 1024
    i32.const 2048
    call $add)
  
  (export "main" (func $main))
)`,
  rss: `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Nexus Engineering Blog</title>
    <link>https://nexus.dev/blog</link>
    <description>Deep dives into high-performance web architecture.</description>
    <language>en-us</language>
    <lastBuildDate>Sat, 14 Mar 2026 10:00:00 GMT</lastBuildDate>
    <item>
      <title>Optimizing WASM Runtimes</title>
      <link>https://nexus.dev/blog/wasm-optimization</link>
      <guid isPermaLink="false">post-992</guid>
      <pubDate>Sat, 14 Mar 2026 08:00:00 GMT</pubDate>
      <dc:creator>Adam Elfaqir</dc:creator>
      <description>How we achieved 2x faster execution in the browser.</description>
      <content:encoded><![CDATA[
        <p>By leveraging <strong>SIMD</strong> and shared memory, we've pushed the boundaries of what's possible in the browser.</p>
      ]]></content:encoded>
    </item>
  </channel>
</rss>`,
  atom: `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>NexusOS Updates</title>
  <subtitle>Real-time system status and feature releases.</subtitle>
  <link href="https://nexus.dev/atom.xml" rel="self" />
  <updated>2026-03-14T10:00:00Z</updated>
  <author>
    <name>Nexus Core Team</name>
  </author>
  <id>tag:nexus.dev,2026:/feed</id>

  <entry>
    <title>v4.0 Release Candidate</title>
    <link href="https://nexus.dev/releases/v4-rc" />
    <id>tag:nexus.dev,2026:/releases/v4-rc</id>
    <updated>2026-03-14T09:30:00Z</updated>
    <summary>The most stable and performant NexusOS yet.</summary>
  </entry>
</feed>`,
  rdf: `<?xml version="1.0"?>
<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"
         xmlns:dc="http://purl.org/dc/elements/1.1/"
         xmlns:schema="http://schema.org/">
  <rdf:Description rdf:about="https://nexus.dev/project/nexus-os">
    <dc:title>NexusOS Core</dc:title>
    <dc:description>A distributed operating system for the modern web.</dc:description>
    <dc:creator>Nexus Labs</dc:creator>
    <dc:date>2026-03-14</dc:date>
    <schema:softwareVersion>4.0.0-beta</schema:softwareVersion>
    <schema:license rdf:resource="https://opensource.org/licenses/Apache-2.0" />
  </rdf:Description>
</rdf:RDF>`
};

// ==========================================================================
// Modern Portfolio Interactive Features
// 1. Scroll Reading Progress & Back-to-Top
// 2. Interactive Full-Stack Automotive Architecture Explorer
// 3. Quick-Jump Command Palette (Ctrl+K / Cmd+K)
// 4. One-Click Email Copy with Toast Feedback
// ==========================================================================

(function () {
    'use strict';

    const ARCH_LAYERS = {
        app: {
            badge: 'LAYER 5 · APPLICATION & HMI/UX',
            title: 'AAOS Default Cockpit Apps, SystemUI & Multi-Display HMI',
            summary: 'Designing driver-safe, jank-free 60fps Android Automotive applications and default platform UX across center infotainment and digital cluster displays.',
            highlights: [
                'Custom SystemUI (status bar, heads-up notifications, quick media & tuner controls) and modular Car Launcher for VW Group EV platforms',
                'Clean Architecture, MVI/MVVM, Jetpack (ViewModel, Lifecycle, StateFlow/Coroutines), and Android Activities / TaskView / ActivityOptions',
                'CarUxRestrictions safety enforcement, Runtime Resource Overlays (RROs) for multi-brand OEM theming, and C++/Qt/QML Wayland cluster UI',
                'Frame-level profiling with Perfetto, Systrace, and Android Studio Profiler sustaining deterministic 60fps rendering'
            ],
            tech: ['Kotlin', 'Java', 'AAOS SystemUI', 'Car Launcher', 'TaskView / Activities', 'MVI / MVVM', 'CarUxRestrictions', 'RROs', 'Qt/QML', 'Perfetto']
        },
        framework: {
            badge: 'LAYER 4 · ANDROID FRAMEWORK & CARSERVICE',
            title: 'AOSP Framework, CarService Internals & System Stabilization',
            summary: 'Extending core Android Automotive framework services, multi-display windowing, process lifecycle management, and Android OS version migrations.',
            highlights: [
                'CarService subsystems: CarPropertyManager, CarPowerManager, CarInputManager, CarAudioService, and BroadcastRadioService integration',
                'Multi-User Multi-Display (MUMD) routing across AMS/WMS and SurfaceFlinger composition pipelines',
                'Android OS version migrations (Android 11 → 13 → 14/15), Project Treble separation, VNDK compliance, and CTS / VTS certification',
                'Memory trim (onTrimMemory), lmkd tuning, runtime/privileged permissions, and SELinux (.te) MAC policy hardening'
            ],
            tech: ['AOSP Framework', 'CarService', 'AMS / WMS', 'MUMD', 'Treble & VNDK', 'SELinux (.te)', 'lmkd', 'CTS / VTS', 'Android 11→15']
        },
        hal: {
            badge: 'LAYER 3 · HAL, BINDER IPC & NATIVE SERVICES',
            title: 'Custom AIDL/HIDL HALs, Zero-Copy IPC & High-Performance C++/Rust',
            summary: 'Building deterministic native daemons and modular Hardware Abstraction Layers bridging vehicle hardware buses and sensors to Android services.',
            highlights: [
                'Vehicle HAL (VHAL in Modern C++17/20), BroadcastRadio Tuner HAL (IBroadcastRadio.aidl), Audio HAL (IAudioControl), Automotive EVS & Camera HAL3',
                'Zero-copy Binder IPC Parcel serialization, JNI/NDK native bridges, and SOME/IP over Automotive Ethernet & SocketCAN gateways',
                'High-throughput concurrency: lock-free std::atomic queues, SIMD vectorization, cache-line alignment, and lock-safe Rust telemetry pipelines',
                'Hermetic Bazel (Starlark/RBE) builds (~65% faster CI) and TDD with GoogleTest/GMock (94%+ coverage) + Valgrind/Coverity'
            ],
            tech: ['Modern C++14/17/20/23', 'Rust', 'AIDL / HIDL', 'Binder IPC', 'VHAL', 'IBroadcastRadio', 'Automotive EVS', 'SOME/IP', 'Bazel', 'GTest (94%+)']
        },
        bsp: {
            badge: 'LAYER 2 · LINUX KERNEL, DRIVERS & MULTI-SOC BSP',
            title: 'Embedded Linux, Device Drivers, Thermal/DVFS & SoC Board Bring-Up',
            summary: 'Hands-on hardware/software bring-up from bootloader and Device Tree through kernel character/V4L2 drivers, RTOS firmware, and lab validation.',
            highlights: [
                'Cross-SoC board bring-up: Qualcomm Snapdragon/RB3, Renesas R-Car, TI TDA3x (ARM/DSP), NVIDIA Jetson Nano, NXP S32K344, and Raspberry Pi 4',
                'U-Boot/LK & SWDL bootloaders, init.rc, Device Trees (.dts/.dtsi), pinmux (pinctrl), clock/power sequencing, and custom Yocto/AOSP BSPs',
                'Linux kernel character drivers (I2C, SPI, GPIO, ADS1115 ADC), native V4L2 (mmap/dmabuf) capture, and closed-loop thermal/DVFS (<43°C skin temp)',
                'Hardware lab debugging with Lauterbach Trace32 JTAG, oscilloscopes, logic analyzers, ftrace, TI Sys/Bios RTOS, QNX RTOS & AUTOSAR HSM/SecOC'
            ],
            tech: ['Linux Kernel', 'Yocto Project', 'U-Boot / LK', 'Device Trees (.dts)', 'I2C / SPI / GPIO / V4L2', 'Thermal / DVFS', 'TI Sys/Bios RTOS', 'QNX RTOS', 'Trace32 JTAG', 'HSM / SecOC']
        },
        firmware: {
            badge: 'LAYER 2B · EMBEDDED FIRMWARE & MCU PERIPHERALS',
            title: 'Bare-Metal / RTOS Firmware, Low-Level Peripherals & Bootloaders',
            summary: 'Engineering deterministic bare-metal and RTOS firmware across ARM Cortex-M, NXP S32K344, TI TDA3x (ARM/DSP), and STM32 with register-level peripheral mastery and hardware bench verification.',
            highlights: [
                'Communication Peripherals: SPI, I2C, UART/USART, CAN / CAN-FD, LIN, I2S, and Automotive Ethernet / SOME/IP register & MCAL drivers',
                'Core MCU Peripherals: Zero-copy DMA circular buffers, 12-bit ADC/DAC sampling, PWM motor/actuator control, Hardware Timers/ICU, GPIO, NVIC Interrupts, and Watchdog (WDT)',
                'Real-Time Firmware & Bootloaders: TI Sys/Bios RTOS, QNX, FreeRTOS, SWDL dual-bank flash bootloaders, HSM Secure Boot, AUTOSAR BSW/SecOC, and MISRA-C compliance',
                'Silicon-Level Lab Validation: Lauterbach Trace32 JTAG debugging, multi-channel oscilloscopes, logic analyzers, Vector CANoe, and Coverity static analysis'
            ],
            tech: ['Embedded C / C++', 'SPI / I2C / UART', 'CAN / CAN-FD / LIN', 'DMA / ADC / PWM', 'Timers / GPIO / NVIC', 'Watchdog / Bootloaders', 'NXP S32K344 / STM32', 'TI TDA3x / RTOS', 'MISRA-C', 'Trace32 / Oscilloscope']
        },
        ai: {
            badge: 'LAYER 1 · AI, LLMs, EDGE VISION & AI AGENTS',
            title: 'On-Device Edge AI in AAOS, LLMs, RAG & Autonomous Diagnostic Agents',
            summary: 'Combining ITI/EPITA Embedded AI training and AWS ML Specialty expertise with production C++/Python/Rust pipelines for intelligent cockpit and edge systems.',
            highlights: [
                'In-Cabin Guard (ICG) on NVIDIA Jetson Nano: custom Yocto BSP + GStreamer + YOLOv8 & Swin Transformer sustaining <45ms 1080p inference',
                'AAOS On-Device AI integration: native C++ V4L2/JNI bridges feeding TensorFlow Lite hazard detection, OpenCV & offline VOSK voice commands (SeiDrive & VisionDrive)',
                'AutoAgent diagnostic platform: lock-safe Rust CAN telemetry queue + PyTorch PPO reinforcement learning + LangChain/RAG LLM diagnostic reasoning',
                'Model optimization awareness (quantization, pruning, fixed-point/mixed precision) & AWS ML Specialty cloud-to-edge MLOps'
            ],
            tech: ['PyTorch', 'TensorFlow Lite', 'LLMs & AI Agents', 'LangChain & RAG', 'YOLOv8 / Swin', 'VOSK Voice AI', 'OpenCV', 'Rust', 'Python', 'AWS ML Specialty']
        },
        'system-design': {
            badge: 'FOUNDATION · PROBLEM SOLVING & SYSTEM DESIGN',
            title: 'Algorithms, High-Throughput Concurrency & Scalable System Architecture',
            summary: 'Applying rigorous algorithmic problem solving, Manara-certified System Design, and Clean Architecture principles across embedded ECUs, distributed platforms, and real-time software.',
            highlights: [
                'Algorithmic Problem Solving & DSA: production graph routing (Dijkstra, A*), spatial indexing, dynamic programming, trees, and competitive programming on LeetCode & HackerRank',
                'System Design & Architecture (Manara Tech Certified): scalable microservice & automotive middleware architectures, IPC decoupling, fault tolerance, backpressure, and high availability',
                'Low-Level Performance & Concurrency: lock-free std::atomic ring queues, cache-line alignment, SIMD vectorization, memory layout optimization, and zero-copy buffer pipelines',
                'Maintainable Software Engineering: Clean Architecture, SOLID principles, RAII/PImpl, TDD with GoogleTest/GMock (94%+ coverage), and systematic Root-Cause Analysis (RCA)'
            ],
            tech: ['Algorithms & DSA', 'System Design', 'Clean Architecture', 'SOLID & Patterns', 'Dijkstra / A*', 'Lock-Free Concurrency', 'Scalability & Caching', 'LeetCode / HackerRank', 'Manara Certified']
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        initScrollProgressAndTop();
        initArchitectureExplorer();
        initCommandPalette();
        initCopyEmailButtons();
    });

    // --- 1. Scroll Progress Bar & Back-to-Top ---
    function initScrollProgressAndTop() {
        const progressBar = document.getElementById('scroll-progress-bar');
        const backToTop = document.getElementById('back-to-top');

        window.addEventListener('scroll', () => {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
            if (progressBar) {
                progressBar.style.width = scrolled + '%';
            }
            if (backToTop) {
                backToTop.classList.toggle('visible', window.scrollY > 420);
            }
        }, { passive: true });

        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }

    // --- 2. Interactive Full-Stack Architecture Explorer ---
    function initArchitectureExplorer() {
        const buttons = document.querySelectorAll('.arch-layer-btn');
        const panel = document.getElementById('arch-detail-panel');
        if (!buttons.length || !panel) return;

        function renderLayer(key) {
            const data = ARCH_LAYERS[key];
            if (!data) return;

            buttons.forEach(btn => {
                const isActive = btn.getAttribute('data-layer') === key;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-selected', String(isActive));
            });

            panel.innerHTML = `
                <span class="arch-detail-badge">${data.badge}</span>
                <h3>${data.title}</h3>
                <p class="arch-summary">${data.summary}</p>
                <ul class="arch-highlights">
                    ${data.highlights.map(item => `<li><i class="fas fa-check-circle" aria-hidden="true"></i><span>${item}</span></li>`).join('')}
                </ul>
                <div class="arch-tech-chips">
                    ${data.tech.map(t => `<span class="arch-tech-chip">${t}</span>`).join('')}
                </div>
            `;
        }

        buttons.forEach(btn => {
            btn.addEventListener('click', () => renderLayer(btn.getAttribute('data-layer')));
        });

        renderLayer('app');
    }

    // --- 3. Command Palette (Ctrl+K / Cmd+K Quick Jump) ---
    function initCommandPalette() {
        const overlay = document.getElementById('cmd-palette-overlay');
        const input = document.getElementById('cmd-palette-input');
        const resultsEl = document.getElementById('cmd-palette-results');
        const triggers = document.querySelectorAll('[data-open-cmd]');
        if (!overlay || !input || !resultsEl) return;

        const baseItems = [
            { label: 'Home / Hero Overview', tag: 'Section', action: () => jumpTo('#home') },
            { label: 'About Me & Career Timeline (2014–2026)', tag: 'Section', action: () => jumpTo('#about') },
            { label: 'Interactive Architecture & System Design Stack', tag: 'Section', action: () => jumpTo('#architecture') },
            { label: 'Core Engineering Services', tag: 'Section', action: () => jumpTo('#services') },
            { label: 'Featured Projects Explorer (45+)', tag: 'Section', action: () => jumpTo('#projects') },
            { label: 'All Projects Dedicated Page', tag: 'Page', action: () => { window.location.href = './projects/'; } },
            { label: 'Certifications & Manara System Design', tag: 'Section', action: () => jumpTo('#certificates') },
            { label: 'Colleague & Manager Testimonials', tag: 'Section', action: () => jumpTo('#testimonials') },
            { label: 'Startups & Teaching Ventures', tag: 'Page', action: () => { window.location.href = './startups/'; } },
            { label: 'Technical Blog & Articles', tag: 'Page', action: () => { window.location.href = './blog/'; } },
            { label: 'Contact & Schedule Meeting', tag: 'Section', action: () => jumpTo('#contact') },
            { label: 'View / Download Latest CV (Google Drive)', tag: 'Action', action: () => { window.open('https://drive.google.com/drive/folders/1XfmfWf7D9TBm6izT0qkpgJavuQ2yHP8P?usp=sharing', '_blank', 'noopener,noreferrer'); } },
            { label: 'Toggle Light / Dark Theme', tag: 'Action', action: () => document.getElementById('theme-toggle')?.click() },
            { label: 'Copy Email (abdullah.abdelhakeem25@gmail.com)', tag: 'Action', action: () => copyEmail('abdullah.abdelhakeem25@gmail.com') }
        ];

        function getSearchItems() {
            const items = [...baseItems];
            if (window.projectManager && Array.isArray(window.projectManager.projects)) {
                window.projectManager.projects.forEach(p => {
                    items.push({
                        label: p.title,
                        tag: `Project · ${p.year || ''}`,
                        searchText: `${p.title} ${(p.technologies || []).join(' ')} ${p.role || ''}`.toLowerCase(),
                        action: () => {
                            jumpTo('#projects');
                            setTimeout(() => window.projectManager.showProjectDetails(p.id), 250);
                        }
                    });
                });
            }
            return items;
        }

        function jumpTo(selector) {
            const el = document.querySelector(selector);
            if (!el) return;
            const navH = document.getElementById('navbar')?.offsetHeight || 64;
            window.scrollTo({ top: el.offsetTop - navH, behavior: 'smooth' });
        }

        function renderResults(query) {
            const q = (query || '').trim().toLowerCase();
            const filtered = getSearchItems().filter(item => {
                if (!q) return item.tag !== 'Project' && !item.tag.startsWith('Project');
                const hay = item.searchText || `${item.label} ${item.tag}`.toLowerCase();
                return hay.includes(q);
            }).slice(0, 14);

            if (!filtered.length) {
                resultsEl.innerHTML = `<div style="padding:1rem;text-align:center;color:var(--text-muted);font-size:0.9rem;">No matches found for "${query}"</div>`;
                return;
            }

            resultsEl.innerHTML = '';
            filtered.forEach(item => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'cmd-item';
                btn.innerHTML = `<span>${item.label}</span><span class="cmd-item-tag">${item.tag}</span>`;
                btn.addEventListener('click', () => {
                    closePalette();
                    item.action();
                });
                resultsEl.appendChild(btn);
            });
        }

        function openPalette() {
            overlay.classList.add('open');
            overlay.setAttribute('aria-hidden', 'false');
            input.value = '';
            renderResults('');
            setTimeout(() => input.focus(), 40);
        }

        function closePalette() {
            overlay.classList.remove('open');
            overlay.setAttribute('aria-hidden', 'true');
        }

        triggers.forEach(t => t.addEventListener('click', openPalette));
        overlay.addEventListener('click', e => {
            if (e.target === overlay) closePalette();
        });
        input.addEventListener('input', e => renderResults(e.target.value));

        document.addEventListener('keydown', e => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                if (overlay.classList.contains('open')) closePalette();
                else openPalette();
            } else if (e.key === 'Escape' && overlay.classList.contains('open')) {
                closePalette();
            }
        });
    }

    // --- 4. Copy Email Helper ---
    function copyEmail(email) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(email).then(() => {
                if (typeof window.showNotification === 'function') {
                    window.showNotification(`Copied ${email} to clipboard!`, 'success');
                }
            }).catch(() => {});
        }
    }

    function initCopyEmailButtons() {
        document.querySelectorAll('[data-copy-email]').forEach(btn => {
            btn.addEventListener('click', () => {
                const email = btn.getAttribute('data-copy-email') || 'abdullah.abdelhakeem25@gmail.com';
                copyEmail(email);
                const orig = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-check"></i> Copied';
                setTimeout(() => { btn.innerHTML = orig; }, 1800);
            });
        });
    }
})();

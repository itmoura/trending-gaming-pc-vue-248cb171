const { createApp } = Vue;

createApp({
    data() {
        return {
            activeCategory: 'cpu',
            selectedComponents: {},
            categories: [
                { id: 'cpu', name: 'Processador', icon: 'fas fa-microchip' },
                { id: 'gpu', name: 'Placa de Vídeo', icon: 'fas fa-tv' },
                { id: 'ram', name: 'Memória RAM', icon: 'fas fa-memory' },
                { id: 'storage', name: 'Armazenamento', icon: 'fas fa-hdd' },
                { id: 'motherboard', name: 'Placa-Mãe', icon: 'fas fa-server' },
                { id: 'psu', name: 'Fonte', icon: 'fas fa-plug' },
                { id: 'case', name: 'Gabinete', icon: 'fas fa-cube' },
                { id: 'cooler', name: 'Cooler', icon: 'fas fa-fan' }
            ],
            components: {
                cpu: [
                    { id: 1, name: 'AMD Ryzen 9 7950X', price: 3200, performance: 98, rating: 5, description: 'Processador top de linha para gaming extremo' },
                    { id: 2, name: 'Intel Core i9-13900K', price: 3000, performance: 96, rating: 5, description: 'Excelente para gaming e streaming' },
                    { id: 3, name: 'AMD Ryzen 7 7700X', price: 2200, performance: 90, rating: 5, description: 'Ótimo custo-benefício para gamers' },
                    { id: 4, name: 'Intel Core i7-13700K', price: 2100, performance: 88, rating: 4, description: 'Sólido para gaming 1440p' },
                    { id: 5, name: 'AMD Ryzen 5 7600X', price: 1500, performance: 82, rating: 4, description: 'Entrada no gaming de alta performance' },
                    { id: 6, name: 'Intel Core i5-13600K', price: 1400, performance: 80, rating: 4, description: 'Excelente para gaming 1080p' }
                ],
                gpu: [
                    { id: 1, name: 'NVIDIA RTX 4090', price: 8500, performance: 100, rating: 5, description: 'A placa de vídeo mais poderosa do mercado' },
                    { id: 2, name: 'NVIDIA RTX 4080', price: 6500, performance: 92, rating: 5, description: 'Excelente para 4K gaming' },
                    { id: 3, name: 'AMD RX 7900 XTX', price: 5800, performance: 88, rating: 4, description: 'Competitiva para 4K gaming' },
                    { id: 4, name: 'NVIDIA RTX 4070 Ti', price: 4200, performance: 82, rating: 4, description: 'Ótima para 1440p gaming' },
                    { id: 5, name: 'AMD RX 7800 XT', price: 3500, performance: 78, rating: 4, description: 'Excelente custo-benefício 1440p' },
                    { id: 6, name: 'NVIDIA RTX 4060 Ti', price: 2800, performance: 70, rating: 4, description: 'Sólida para 1080p gaming' }
                ],
                ram: [
                    { id: 1, name: 'G.Skill Trident Z5 64GB DDR5-6000', price: 2800, performance: 95, rating: 5, description: 'RAM premium para workstation gaming' },
                    { id: 2, name: 'Corsair Dominator 32GB DDR5-5600', price: 1800, performance: 90, rating: 5, description: 'Excelente para gaming e streaming' },
                    { id: 3, name: 'Kingston Fury Beast 32GB DDR5-5200', price: 1400, performance: 85, rating: 4, description: 'Ótimo custo-benefício DDR5' },
                    { id: 4, name: 'G.Skill Ripjaws V 32GB DDR4-3600', price: 800, performance: 75, rating: 4, description: 'Sólida opção DDR4' },
                    { id: 5, name: 'Corsair Vengeance LPX 16GB DDR4-3200', price: 450, performance: 65, rating: 3, description: 'Entrada para gaming' },
                    { id: 6, name: 'Kingston HyperX Fury 16GB DDR4-2666', price: 350, performance: 55, rating: 3, description: 'Básica para gaming casual' }
                ],
                storage: [
                    { id: 1, name: 'Samsung 980 PRO 2TB NVMe', price: 1200, performance: 95, rating: 5, description: 'SSD ultra-rápido para loading instantâneo' },
                    { id: 2, name: 'WD Black SN850X 1TB NVMe', price: 650, performance: 90, rating: 5, description: 'Excelente para gaming' },
                    { id: 3, name: 'Kingston NV2 1TB NVMe', price: 400, performance: 80, rating: 4, description: 'Bom custo-benefício SSD' },
                    { id: 4, name: 'Crucial MX4 1TB SATA', price: 300, performance: 65, rating: 4, description: 'SSD SATA confiável' },
                    { id: 5, name: 'Seagate Barracuda 2TB HDD', price: 250, performance: 40, rating: 3, description: 'Armazenamento em massa' },
                    { id: 6, name: 'WD Blue 1TB HDD', price: 180, performance: 35, rating: 3, description: 'HDD básico para arquivos' }
                ],
                motherboard: [
                    { id: 1, name: 'ASUS ROG Crosshair X670E Hero', price: 2200, performance: 95, rating: 5, description: 'Placa-mãe premium AMD AM5' },
                    { id: 2, name: 'MSI MPG Z790 Carbon WiFi', price: 1800, performance: 90, rating: 5, description: 'Excelente para Intel 13ª gen' },
                    { id: 3, name: 'ASUS TUF Gaming B650-Plus', price: 1200, performance: 80, rating: 4, description: 'Sólida opção AMD B650' },
                    { id: 4, name: 'MSI PRO B660M-A WiFi', price: 800, performance: 70, rating: 4, description: 'Boa opção Intel B660' },
                    { id: 5, name: 'ASRock B550M Pro4', price: 600, performance: 65, rating: 3, description: 'Básica AMD B550' },
                    { id: 6, name: 'Gigabyte H510M H', price: 400, performance: 55, rating: 3, description: 'Entrada Intel H510' }
                ],
                psu: [
                    { id: 1, name: 'Corsair AX1000 80+ Titanium', price: 1800, performance: 98, rating: 5, description: 'Fonte premium 1000W modular' },
                    { id: 2, name: 'Seasonic Focus GX-850 80+ Gold', price: 1200, performance: 90, rating: 5, description: 'Excelente 850W modular' },
                    { id: 3, name: 'EVGA SuperNOVA 750W 80+ Gold', price: 900, performance: 85, rating: 4, description: 'Confiável 750W modular' },
                    { id: 4, name: 'Cooler Master MWE Gold 650W', price: 600, performance: 75, rating: 4, description: 'Boa opção 650W' },
                    { id: 5, name: 'Corsair CV550 80+ Bronze', price: 400, performance: 65, rating: 3, description: 'Básica 550W' },
                    { id: 6, name: 'EVGA BR 450W 80+ Bronze', price: 300, performance: 55, rating: 3, description: 'Entrada 450W' }
                ],
                case: [
                    { id: 1, name: 'Lian Li O11 Dynamic EVO', price: 800, performance: 90, rating: 5, description: 'Gabinete premium com excelente airflow' },
                    { id: 2, name: 'Fractal Design Meshify C', price: 600, performance: 85, rating: 5, description: 'Ótimo airflow e design' },
                    { id: 3, name: 'Corsair 4000D Airflow', price: 500, performance: 80, rating: 4, description: 'Excelente custo-benefício' },
                    { id: 4, name: 'NZXT H510', price: 400, performance: 70, rating: 4, description: 'Design limpo e moderno' },
                    { id: 5, name: 'Cooler Master MasterBox Q300L', price: 250, performance: 60, rating: 3, description: 'Compacto e básico' },
                    { id: 6, name: 'Pcyes Gamer Mid Tower', price: 150, performance: 50, rating: 3, description: 'Entrada para gaming' }
                ],
                cooler: [
                    { id: 1, name: 'NZXT Kraken Z73 360mm AIO', price: 1200, performance: 95, rating: 5, description: 'Water cooler premium com LCD' },
                    { id: 2, name: 'Corsair H100i RGB Pro XT', price: 800, performance: 88, rating: 5, description: 'AIO 240mm confiável' },
                    { id: 3, name: 'Noctua NH-D15', price: 600, performance: 85, rating: 5, description: 'Air cooler premium silencioso' },
                    { id: 4, name: 'Cooler Master Hyper 212', price: 200, performance: 70, rating: 4, description: 'Clássico air cooler' },
                    { id: 5, name: 'DeepCool Gammaxx 400', price: 120, performance: 60, rating: 3, description: 'Básico para CPUs entry' },
                    { id: 6, name: 'Cooler Box Intel/AMD', price: 50, performance: 45, rating: 2, description: 'Cooler que vem com o processador' }
                ]
            },
            games: [
                { name: 'Cyberpunk 2077', minPerformance: 80, fps: { low: 30, medium: 60, high: 90, ultra: 120 } },
                { name: 'Call of Duty: Warzone', minPerformance: 70, fps: { low: 60, medium: 90, high: 120, ultra: 165 } },
                { name: 'Elden Ring', minPerformance: 60, fps: { low: 45, medium: 60, high: 90, ultra: 120 } },
                { name: 'Fortnite', minPerformance: 50, fps: { low: 60, medium: 120, high: 165, ultra: 240 } },
                { name: 'Valorant', minPerformance: 40, fps: { low: 120, medium: 200, high: 300, ultra: 400 } },
                { name: 'League of Legends', minPerformance: 30, fps: { low: 144, medium: 200, high: 300, ultra: 500 } }
            ]
        }
    },
    computed: {
        totalPrice() {
            return Object.values(this.selectedComponents).reduce((total, component) => {
                return total + (component ? component.price : 0);
            }, 0);
        },
        gamingScore() {
            const components = Object.values(this.selectedComponents);
            if (components.length === 0) return 0;
            
            const gpuWeight = 0.4;
            const cpuWeight = 0.3;
            const ramWeight = 0.15;
            const storageWeight = 0.15;
            
            const gpu = this.selectedComponents.gpu;
            const cpu = this.selectedComponents.cpu;
            const ram = this.selectedComponents.ram;
            const storage = this.selectedComponents.storage;
            
            let score = 0;
            if (gpu) score += gpu.performance * gpuWeight;
            if (cpu) score += cpu.performance * cpuWeight;
            if (ram) score += ram.performance * ramWeight;
            if (storage) score += storage.performance * storageWeight;
            
            return Math.round(score);
        },
        performanceScore() {
            const components = Object.values(this.selectedComponents);
            if (components.length === 0) return 0;
            
            const totalPerformance = components.reduce((sum, comp) => sum + (comp ? comp.performance : 0), 0);
            return Math.round(totalPerformance / components.length);
        },
        valueScore() {
            if (this.totalPrice === 0) return 0;
            
            const performancePerReal = this.performanceScore / (this.totalPrice / 1000);
            return Math.min(100, Math.round(performancePerReal * 10));
        }
    },
    methods: {
        getComponentsByCategory(categoryId) {
            return this.components[categoryId] || [];
        },
        selectComponent(categoryId, component) {
            this.selectedComponents[categoryId] = component;
        },
        isSelected(categoryId, componentId) {
            return this.selectedComponents[categoryId] && this.selectedComponents[categoryId].id === componentId;
        },
        clearBuild() {
            this.selectedComponents = {};
        },
        generateRandomBuild() {
            this.categories.forEach(category => {
                const components = this.components[category.id];
                const randomComponent = components[Math.floor(Math.random() * components.length)];
                this.selectedComponents[category.id] = randomComponent;
            });
        },
        shareBuild() {
            const buildText = this.categories.map(category => {
                const component = this.selectedComponents[category.id];
                return `${category.name}: ${component ? component.name : 'Não selecionado'}`;
            }).join('\n');
            
            const shareText = `🎮 Minha Build Gaming PC:\n\n${buildText}\n\n💰 Total: R$ ${this.totalPrice.toLocaleString('pt-BR')}\n🎯 Gaming Score: ${this.gamingScore}%\n\n🤖 Criado com Gaming PC Builder Simulator`;
            
            if (navigator.share) {
                navigator.share({
                    title: 'Minha Build Gaming PC',
                    text: shareText
                });
            } else {
                navigator.clipboard.writeText(shareText).then(() => {
                    alert('Build copiada para a área de transferência!');
                });
            }
        },
        getPerformanceRating() {
            const score = this.gamingScore;
            if (score >= 90) return '🏆 Enthusiast Gaming';
            if (score >= 80) return '🎮 High-End Gaming';
            if (score >= 70) return '⚡ Performance Gaming';
            if (score >= 60) return '🎯 Mainstream Gaming';
            if (score >= 50) return '📱 Entry Gaming';
            return '🔧 Build Incompleta';
        },
        getRecommendedGames() {
            const currentScore = this.gamingScore;
            return this.games.filter(game => game.minPerformance <= currentScore).map(game => {
                let fps;
                if (currentScore >= 90) fps = game.fps.ultra;
                else if (currentScore >= 80) fps = game.fps.high;
                else if (currentScore >= 70) fps = game.fps.medium;
                else fps = game.fps.low;
                
                return { name: game.name, fps };
            });
        },
        getGamePerformanceClass(fps) {
            if (fps >= 120) return 'bg-green-600 text-white';
            if (fps >= 60) return 'bg-yellow-600 text-white';
            return 'bg-red-600 text-white';
        }
    },
    mounted() {
        // Animação inicial
        setTimeout(() => {
            this.generateRandomBuild();
        }, 1000);
    }
}).mount('#app');

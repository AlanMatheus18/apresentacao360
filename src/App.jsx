import React, { useState } from 'react';
import logo from './assets/AI-Atende-1-1.png.webp';
import atrair from './assets/atrair.png';
// --- ÍCONES (Componentes React para substituir a biblioteca Lucide) ---
// Em um projeto real, você instalaria a biblioteca `lucide-react`
// npm install lucide-react
// e importaria os ícones assim: import { Target } from 'lucide-react';

const Icon = ({ children, className = '', size = 24 }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        {children}
    </svg>
);

const Target = (props) => <Icon {...props}><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></Icon>;
const Cpu = (props) => <Icon {...props}><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></Icon>;
const TrendingUp = (props) => <Icon {...props}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></Icon>;
const CheckCircle = (props) => <Icon {...props}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></Icon>;
const ArrowDown = (props) => <Icon {...props}><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></Icon>;
const ArrowUp = (props) => <Icon {...props}><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></Icon>;
const CalendarCheck = (props) => <Icon {...props}><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="m9 16 2 2 4-4"></path></Icon>;
const DollarSign = (props) => <Icon {...props}><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></Icon>;
const Percent = (props) => <Icon {...props}><line x1="19" y1="5" x2="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></Icon>;
const Timer = (props) => <Icon {...props}><line x1="10" y1="2" x2="14" y2="2"></line><line x1="12" y1="14" x2="12" y2="18"></line><path d="M19 10a7 7 0 1 0-11.85 5"></path><path d="M22 14a10 10 0 1 0-15.39 8.12"></path></Icon>;
const MessageSquare = (props) => <Icon {...props}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></Icon>;
const Plug = (props) => <Icon {...props}><path d="M12 22v-5"></path><path d="M9 8V2"></path><path d="M15 8V2"></path><path d="M18 8h2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2"></path><path d="M4 8H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2"></path><path d="M12 17a2 2 0 0 0 2-2v-4a2 2 0 0 0-4 0v4a2 2 0 0 0 2 2z"></path></Icon>;
const PhoneCall = (props) => <Icon {...props}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></Icon>;
const BarChart2 = (props) => <Icon {...props}><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></Icon>;
const Stethoscope = (props) => <Icon {...props}><path d="M4.8 2.3A.3.3 0 1 0 5 2a3.5 3.5 0 0 1 3.5 3.5c0 1.2-.6 2.3-1.5 3"></path><path d="M8 14v5.5a2.5 2.5 0 0 1-5 0V14"></path><path d="M19 6.8a.3.3 0 1 0-.4-.5 3.5 3.5 0 0 0-3.5-3.2c-1.2.1-2.3.7-3 1.5"></path><path d="M16 14v5.5a2.5 2.5 0 0 0 5 0V14"></path><circle cx="12" cy="12" r="10"></circle></Icon>;
const Users = (props) => <Icon {...props}><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><path d="M20 8v6"></path><path d="M23 11h-6"></path></Icon>;
const Globe = (props) => <Icon {...props}><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></Icon>;
const Trophy = (props) => <Icon {...props}><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></Icon>;
const Linkedin = (props) => <Icon {...props}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></Icon>;
const Facebook = (props) => <Icon {...props}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></Icon>;
const Instagram = (props) => <Icon {...props}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></Icon>;
const MenuIcon = (props) => <Icon {...props}><line x1="4" y1="6" x2="20" y2="6"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="18" x2="20" y2="18"></line></Icon>;
// O seu SVG do logo original estava vazio, então usei um placeholder. 
// Substitua o conteúdo deste componente pelo seu SVG.
const AiAtendeLogo = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/></svg>;


// --- Componente Header ---
const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navLinks = [
        { href: '#hero', text: 'Início' },
        { href: '#overview', text: 'Visão Geral' },
        { href: '#how-it-works', text: 'Como Funciona' },
        { href: '#roi-indicators', text: 'ROI & Sucesso' },
        { href: '#differentials', text: 'Diferenciais' },
        { href: '#contact', text: 'Contacto' },
    ];

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="bg-white shadow-sm py-4 sticky top-0 z-50">
            <nav className="container mx-auto px-4 flex justify-between items-center">
                <a href="#hero" className="text-2xl font-bold text-[#6EC1E4] flex items-center space-x-2">
                    <img src={logo} alt="" />
                    <span>AI Atende</span>
                </a>
                <ul className="hidden md:flex space-x-6">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <a href={link.href} className="text-gray-600 hover:text-indigo-600 font-medium transition duration-300">
                                {link.text}
                            </a>
                        </li>
                    ))}
                </ul>
                <a href="#contact" className="hidden md:block bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700 transition duration-300 shadow-lg">
                    Fale Connosco
                </a>
                <button className="md:hidden text-gray-600 hover:text-indigo-600 focus:outline-none" onClick={toggleMenu}>
                    <MenuIcon />
                </button>
            </nav>
            {isMenuOpen && (
                <div className="md:hidden bg-white py-2 shadow-md">
                    <ul className="flex flex-col items-center space-y-2">
                        {navLinks.map((link) => (
                            <li key={link.href} className="w-full">
                                <a href={link.href} onClick={closeMenu} className="block py-2 text-gray-700 hover:bg-gray-100 w-full text-center">
                                    {link.text}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
};

// --- Componente Hero ---
const Hero = () => (
    <section id="hero" className="relative bg-gradient-to-r from-indigo-700 to-purple-800 text-white py-20 md:py-32 overflow-hidden rounded-b-lg shadow-xl">
        <div className="absolute inset-0 opacity-10">
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">Transforme Leads em Clientes Leais com a Jornada 360°</h1>
            <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto" dangerouslySetInnerHTML={{ __html: "A <strong>AI Atende</strong> é a sua solução completa de marketing, qualificação de leads e agendamento para empresas que desejam crescer de forma estruturada. Integramos campanhas digitais, CRM com IA e um funil de agendamento dinâmico, tudo centralizado no <strong>Kommo CRM</strong>. 🚀" }} />
            <div className="flex flex-col space-y-4 md:flex-row md:space-x-4 md:space-y-0 items-center justify-center">
                <a href="#contact" className="bg-white text-indigo-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition duration-300 shadow-lg transform hover:scale-105 w-full md:w-auto text-center">Fale com um Especialista</a>
                <a href="#how-it-works" className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-indigo-700 transition duration-300 shadow-lg transform hover:scale-105 w-full md:w-auto text-center">Veja a Demonstração</a>
            </div>
        </div>
    </section>
);

// --- Componente Overview ---
const Overview = () => (
    <section id="overview" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">Visão Geral da Plataforma AI Atende</h2>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto text-center mb-12" dangerouslySetInnerHTML={{ __html: "A AI Atende é uma solução completa de marketing, qualificação de leads e agendamento, desenhada para atender empresas que desejam otimizar sua captação e gestão de clientes. Nossa plataforma integra campanhas digitais, um CRM robusto com inteligência artificial e um funil de agendamento dinâmico, tudo centralizado no Kommo CRM, para potencializar cada etapa da jornada do cliente." }} />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                <div className="p-8 bg-gray-100 rounded-lg shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-2">
                    <div className="text-indigo-600 mb-4 inline-block"><Target size={48} /></div>
                    <h3 className="text-xl font-semibold mb-4 text-gray-900">Atração Otimizada</h3>
                    <p className="text-gray-700">Capturamos leads de alta qualidade através de campanhas digitais estratégicas e landing pages inteligentes.</p>
                </div>
                <div className="p-8 bg-gray-100 rounded-lg shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-2">
                    <div className="text-indigo-600 mb-4 inline-block"><Cpu size={48} /></div>
                    <h3 className="text-xl font-semibold mb-4 text-gray-900">Qualificação Inteligente</h3>
                    <p className="text-gray-700">Automatizamos a qualificação de leads com bots e assistentes virtuais, garantindo eficiência e personalização.</p>
                </div>
                <div className="p-8 bg-gray-100 rounded-lg shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-2">
                    <div className="text-indigo-600 mb-4 inline-block"><TrendingUp size={48} /></div>
                    <h3 className="text-xl font-semibold mb-4 text-gray-900">Conversão e Medição</h3>
                    <p className="text-gray-700">Otimizamos o agendamento e o pós-venda, com dashboards em tempo real para tomada de decisões ágeis.</p>
                </div>
            </div>
        </div>
    </section>
);

// --- Componente HowItWorks ---
const HowItWorks = () => (
    <section id="how-it-works" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-gray-900">Como a AI Atende Funciona: Nossos Módulos</h2>
            <div className="space-y-20 md:space-y-24">
                {/* Módulo 1: Atrair */}
                <div className="flex flex-col md:flex-row items-center justify-between bg-white p-8 rounded-lg shadow-lg gap-8">
                    <div className="md:w-1/2 md:pr-6">
                        <span className="text-sm font-semibold text-indigo-600 uppercase mb-2 block">Módulo 1</span>
                        <h3 className="text-3xl font-bold text-gray-900 mb-4">Atrair: Captura Inteligente de Leads</h3>
                        <p className="text-gray-700 mb-4">Geramos leads qualificados através de uma estratégia multicanal e landing pages inteligentes, garantindo que cada interação seja relevante e direcionada.</p>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" /><span><strong>Canais Abrangentes:</strong> Google Ads, Meta (Facebook/Instagram), YouTube.</span></li>
                            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" /><span><strong>Métricas Essenciais:</strong> Monitoramento de CPC, CPM, taxa de cliques (CTR) e conversão para otimização contínua.</span></li>
                            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" /><span><strong>Landing Pages Inteligentes:</strong> Monitoramento em tempo real e captura de dados para personalização de mensagens e remarketing dinâmico.</span></li>
                        </ul>
                        <p className="text-gray-700 mt-4 font-semibold">Impacto Esperado:</p>
                        <ul className="space-y-2 text-gray-700">
                            <li className="flex items-center"><ArrowDown className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" /><span>Redução de custo por lead em até 30%.</span></li>
                            <li className="flex items-center"><ArrowUp className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" /><span>Aumento de 40% no volume de leads qualificados no primeiro mês.</span></li>
                        </ul>
                    </div>
                    <div className="md:w-1/2"><img src={atrair} alt="Ilustração de Atração de Leads" className="w-full h-auto rounded-lg shadow-md" /></div>
                </div>

                {/* Módulo 2: Qualificar */}
                <div className="flex flex-col md:flex-row-reverse items-center justify-between bg-white p-8 rounded-lg shadow-lg gap-8">
                    <div className="md:w-1/2 md:pl-6">
                        <span className="text-sm font-semibold text-indigo-600 uppercase mb-2 block">Módulo 2</span>
                        <h3 className="text-3xl font-bold text-gray-900 mb-4">Qualificar: Automação e IA</h3>
                        <p className="text-gray-700 mb-4" dangerouslySetInnerHTML={{ __html: "Nosso processo de qualificação é automatizado e inteligente, utilizando o <strong>Kommo CRM</strong> como base para garantir que apenas leads com alto potencial cheguem à sua equipa." }} />
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" /><span><strong>Fluxo Automático:</strong> Recepção Virtual → Qualificado → Pré-Agendamento → Agendado → Confirmação → Cliente.</span></li>
                            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" /><span><strong>Interações Inteligentes:</strong> Sequências de comunicação personalizadas para engajamento contínuo.</span></li>
                            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" /><span><strong>Comunicação Automatizada:</strong> Disparo de chamadas e mensagens para maximizar o contato imediato.</span></li>
                        </ul>
                        <p className="text-gray-700 mt-4 font-semibold">Benefícios-Chave:</p>
                        <ul className="space-y-2 text-gray-700">
                            <li className="flex items-center"><ArrowDown className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" /><span>Redução de até 50% do tempo de atendentes humanos.</span></li>
                            <li className="flex items-center"><ArrowUp className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" /><span>Aumento de 25% na taxa de contato inicial.</span></li>
                        </ul>
                    </div>
                    <div className="md:w-1/2"><img src="https://placehold.co/600x400/4F46E5/FFFFFF/png?text=Qualificar+Leads" alt="Ilustração de Qualificação de Leads" className="w-full h-auto rounded-lg shadow-md" /></div>
                </div>

                {/* Módulo 3: Converter */}
                <div className="flex flex-col md:flex-row items-center justify-between bg-white p-8 rounded-lg shadow-lg gap-8">
                    <div className="md:w-1/2 md:pr-6">
                        <span className="text-sm font-semibold text-indigo-600 uppercase mb-2 block">Módulo 3</span>
                        <h3 className="text-3xl font-bold text-gray-900 mb-4">Converter: Vendas e Pós-Venda</h3>
                        <p className="text-gray-700 mb-4">Do agendamento à recompra, otimizamos cada etapa para maximizar suas vendas e garantir a fidelização do cliente.</p>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" /><span><strong>Agendamento Dinâmico:</strong> Funil simplificado com confirmações e reforços automáticos.</span></li>
                            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" /><span><strong>Fluxo Pós-Venda:</strong> Processos de concierge, follow-up e recompra para fidelização e aumento do LTV.</span></li>
                        </ul>
                        <p className="text-gray-700 mt-4 font-semibold">Resultados Típicos:</p>
                        <ul className="space-y-2 text-gray-700">
                            <li className="flex items-center"><ArrowUp className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" /><span>Primeira agenda em até 15 dias; ROI ≥ 3× em 60 dias.</span></li>
                            <li className="flex items-center"><ArrowDown className="w-5 h-5 text-red-500 mr-2 flex-shrink-0" /><span>Redução de no-show em 42%.</span></li>
                        </ul>
                    </div>
                    <div className="md:w-1/2"><img src="https://placehold.co/600x400/3730A3/FFFFFF/png?text=Converter+Vendas" alt="Ilustração de Conversão de Vendas" className="w-full h-auto rounded-lg shadow-md" /></div>
                </div>

                {/* Módulo 4: Medir */}
                <div className="flex flex-col md:flex-row-reverse items-center justify-between bg-white p-8 rounded-lg shadow-lg gap-8">
                    <div className="md:w-1/2 md:pl-6">
                        <span className="text-sm font-semibold text-indigo-600 uppercase mb-2 block">Módulo 4</span>
                        <h3 className="text-3xl font-bold text-gray-900 mb-4">Medir: Análise de Dados Contínua</h3>
                        <p className="text-gray-700 mb-4">Monitoramos cada etapa da jornada com dashboards em tempo real, garantindo decisões ágeis e a maximização do seu ROI.</p>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start"><CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-1 flex-shrink-0" /><span><strong>Dashboards de Performance:</strong> KPIs essenciais (CAC, ROAS, LTV) em tempo real para ajustes estratégicos.</span></li>
                        </ul>
                        <p className="text-gray-700 mt-4 font-semibold">Resultados Típicos:</p>
                        <ul className="space-y-2 text-gray-700">
                            <li className="flex items-center"><ArrowUp className="w-5 h-5 text-green-500 mr-2 flex-shrink-0" /><span>Aumento de receita em 38%.</span></li>
                        </ul>
                    </div>
                    <div className="md:w-1/2"><img src="https://placehold.co/600x400/2A248A/FFFFFF/png?text=Medir+Resultados" alt="Ilustração de Medição de Resultados" className="w-full h-auto rounded-lg shadow-md" /></div>
                </div>
            </div>
        </div>
    </section>
);

// --- Componente RoiIndicators ---
const RoiIndicators = () => {
    const indicators = [
        { icon: <CalendarCheck className="w-10 h-10 mx-auto text-yellow-400" />, title: 'Volume de Agendamentos', text: '+100 leads/mês → +R$ XX.000 em receita.' },
        { icon: <DollarSign className="w-10 h-10 mx-auto text-green-400" />, title: 'Custo por Lead (CPL)', text: 'De R$ 150 → R$ 100 (-33%).' },
        { icon: <Percent className="w-10 h-10 mx-auto text-blue-400" />, title: 'Taxa de Conversão', text: 'Lead→Cliente: de 10% → 15% (x1,5).' },
        { icon: <Timer className="w-10 h-10 mx-auto text-red-400" />, title: 'Tempo de Fechamento', text: 'De 7 dias → 3 dias (-57%).' },
    ];
    return (
        <section id="roi-indicators" className="py-16 md:py-24 bg-indigo-700 text-white">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-12">ROI e Indicadores de Sucesso</h2>
                <p className="text-lg mb-8 max-w-3xl mx-auto">Nossa solução é focada em resultados tangíveis. Veja alguns indicadores típicos de sucesso que nossos clientes alcançam:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {indicators.map((item, index) => (
                        <div key={index} className="p-6 bg-indigo-800 rounded-lg shadow-md">
                            <div className="mb-3">{item.icon}</div>
                            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                            <p className="text-indigo-200">{item.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// --- Componente Differentials ---
const Differentials = () => {
    const differentialsData = [
        { icon: <MessageSquare />, title: "IA Contextual e Personalização", text: "Mensagens hiper-personalizadas baseadas em dados de origem (UTMs), garantindo relevância máxima para cada lead." },
        { icon: <Plug />, title: "Integração Nativa e Flexível", text: "Integração nativa com <strong>Kommo CRM</strong> e flexibilidade via API para conectar-se com outras ferramentas, sem necessidade de trocar seu CRM atual." },
        { icon: <PhoneCall />, title: "Maximização do Contato Imediato", text: "Soluções de voz e comunicação automatizada que maximizam a taxa de contato imediato com o lead." },
        { icon: <BarChart2 />, title: "Dashboards em Tempo Real", text: "Visão completa e em tempo real dos seus KPIs, permitindo decisões rápidas e baseadas em dados." },
        { icon: <Stethoscope />, title: "Especialização em Saúde e Jurídico", text: "Processos e scripts prontos e otimizados para as necessidades específicas de clínicas de saúde e escritórios de advocacia." }
    ];
    return (
        <section id="differentials" className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">Diferenciais Competitivos da AI Atende</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {differentialsData.map((item, index) => (
                        <div key={index} className="p-8 bg-gray-100 rounded-lg shadow-md flex items-start space-x-4">
                            <div className="w-8 h-8 text-indigo-600 flex-shrink-0 mt-1">{item.icon}</div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-gray-900">{item.title}</h3>
                                <p className="text-gray-700" dangerouslySetInnerHTML={{ __html: item.text }}></p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// --- Componente Improvements ---
const Improvements = () => (
    <section id="improvements" className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">Nossa Visão de Futuro e Evolução Contínua</h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">Estamos sempre buscando aprimorar nossa plataforma para oferecer o melhor aos nossos clientes. Algumas de nossas iniciativas futuras incluem:</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-8 bg-white rounded-lg shadow-md"><div className="mb-4 text-indigo-600 inline-block"><Users size={48} /></div><h3 className="text-xl font-semibold mb-4 text-gray-900">Onboarding Aprimorado</h3><p className="text-gray-700">Oferta de workshops mensais e recursos educativos para novos clientes, garantindo uma integração rápida e eficaz.</p></div>
                <div className="p-8 bg-white rounded-lg shadow-md"><div className="mb-4 text-indigo-600 inline-block"><Globe size={48} /></div><h3 className="text-xl font-semibold mb-4 text-gray-900">Expansão de Canais</h3><p className="text-gray-700">Exploração de novos canais de atração, como plataformas de publicidade para nichos corporativos, para ampliar o alcance.</p></div>
                <div className="p-8 bg-white rounded-lg shadow-md"><div className="mb-4 text-indigo-600 inline-block"><Trophy size={48} /></div><h3 className="text-xl font-semibold mb-4 text-gray-900">Gamificação de Equipe</h3><p className="text-gray-700">Implementação de rankings internos e incentivos para engajar e motivar as equipes de atendimento e vendas.</p></div>
            </div>
        </div>
    </section>
);

// --- Componente Contact ---
const Contact = () => (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-r from-purple-700 to-indigo-800 text-white text-center rounded-t-lg shadow-xl">
        <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Pronto para Transformar o Seu Negócio?</h2>
            <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto" dangerouslySetInnerHTML={{ __html: "A <strong>AI Atende</strong> combina atração, qualificação e conversão num único fluxo inteligente, garantindo rápido retorno sobre o investimento e diminuição de no-show." }} />
            <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto">Posso agendar uma reunião de 20 minutos para apresentar valores de implantação e um estudo de ROI personalizado? Tenho disponibilidade amanhã às 11h e 15h. 😊</p>
            <a href="mailto:contato@aiatende.com.br" className="bg-white text-purple-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition duration-300 shadow-lg transform hover:scale-105">Agende Sua Reunião Agora!</a>
        </div>
    </section>
);

// --- Componente Footer ---
const Footer = () => (
    <footer className="bg-gray-900 text-gray-300 py-10">
        <div className="container mx-auto px-4 text-center md:flex md:justify-between md:items-center">
            <p className="mb-4 md:mb-0">&copy; 2025 AI Atende. Todos os direitos reservados.</p>
            <div className="flex justify-center space-x-6">
                <a href="https://www.linkedin.com/in/augencioleite/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition duration-300"><Linkedin /></a>
                <a href="https://www.facebook.com/profile.php?id=61562026346683" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition duration-300"><Facebook /></a>
                <a href="https://www.instagram.com/aiatendebr/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition duration-300"><Instagram /></a>
            </div>
        </div>
    </footer>
);

// --- Componente Principal da Aplicação ---
// Este é o componente que você exportaria e usaria no seu `index.js` ou `main.jsx`
export default function App() {
    return (
        <React.Fragment>
            <Header />
            <main>
                <Hero />
                <Overview />
                <HowItWorks />
                <RoiIndicators />
                <Differentials />
                <Improvements />
                <Contact />
            </main>
            <Footer />
        </React.Fragment>
    );
}

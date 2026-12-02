import {useEffect, useState} from 'react';
import {useNavigate} from 'react-router-dom';

import {ROUTES} from '../config/routes';
import './PresentationPage.css';

function DataCenterIllustration() {
    return (
        <div className="presentation__illustration" role="img" aria-label="Illustration d'une salle de serveurs">
            <div className="illustration__racks">
                <i/><i/><i/>
            </div>
        </div>
    );
}

function SolarIllustration() {
    return (
        <div className="presentation__illustration" role="img" aria-label="Illustration de panneaux photovoltaïques">
            <span className="illustration__sun"/>
            <div className="illustration__panels"><i/><i/><i/><i/></div>
            <span className="illustration__horizon"/>
        </div>
    );
}

function EnergyIllustration() {
    return (
        <div className="presentation__illustration presentation__illustration--energy" role="img" aria-label="Illustration de la consommation électrique">
            <div className="illustration__chart"><i/><i/><i/><i/><i/><i/><i/></div>
            <span className="illustration__bolt">ϟ</span>
        </div>
    );
}

function SystemIllustration() {
    return (
        <div className="presentation__system-diagram" role="img" aria-label="Panneaux solaires, batterie et serveurs reliés">
            <div className="illustration__panels"><i/><i/><i/><i/></div>
            <span className="system-wire"/>
            <div className="illustration__battery">ϟ</div>
            <span className="system-wire"/>
            <div className="illustration__racks"><i/><i/></div>
        </div>
    );
}

function App() {
    return (
        <div className="presentation__cover">
            <div className="presentation__cover-content">
                <h1>SPCEP</h1>
                <div className="presentation__acronym">
                    <span><strong>S</strong>imulateur de <strong>P</strong>roduction et de <strong>C</strong>onsommation <strong>É</strong>lectrique <strong>P</strong>aramétrable</span>
                </div>
            </div>
            <p className="presentation__authors">Thomas COELIER <i/>Anaée HERBILLON <i/>Virgil RIGAGNEAU <i/>Maxime ROBIN <i/>Roman ROINE</p>
        </div>
    );
}

function ContextSlide() {
    return (
        <>
            <h1>L’énergie au cœur <span>du numérique</span></h1>
            <div className="presentation__visual-grid">
                <article className="presentation__visual-card">
                    <DataCenterIllustration/>
                    <p>Une utilisation du numérique toujours plus importante</p>
                </article>
                <article className="presentation__visual-card">
                    <EnergyIllustration/>
                    <p>Des serveurs énergivores</p>
                </article>
                <article className="presentation__visual-card">
                    <SolarIllustration/>
                    <p>Le solaire, une énergie renouvelable</p>
                </article>
            </div>
        </>
    );
}

function ConsumptionSlide() {
    return (
        <>
            <h1>Une consommation &amp; une production <span>qui varient</span></h1>
            <div className="presentation__comparison">
                <article className="presentation__period">
                    <h2>La nuit</h2>
                    <div className="presentation__period-stat">
                        <span>Connexions</span><strong>Peu nombreuses</strong>
                    </div>
                    <div className="presentation__period-stat">
                        <span>Consommation</span><strong>Faible</strong>
                    </div>
                    <div className="presentation__period-stat">
                        <span>Production solaire</span><strong>Nulle</strong>
                    </div>
                </article>
                <article className="presentation__period presentation__period--busy">
                    <h2>La journée</h2>
                    <div className="presentation__period-stat">
                        <span>Connexions</span><strong>Nombreuses</strong>
                    </div>
                    <div className="presentation__period-stat">
                        <span>Consommation</span><strong>Élevée</strong>
                    </div>
                    <div className="presentation__period-stat">
                        <span>Production solaire</span><strong>Selon l’installation et la météo</strong>
                    </div>
                </article>
            </div>
        </>
    );
}

function QuestionSlide() {
    return (
        <>
            <div className="presentation__question">
                <h1>Quelle installation solaire auriez-vous besoin pour alimenter vos serveurs ?</h1>
            </div>
            <div className="presentation__system">
                <SystemIllustration/>
                <p><span>Cas concret</span>Le serveur du département informatique de l’IUT</p>
            </div>
        </>
    );
}

const slides = [
    {label: 'Présentation du projet', content: <App/>},
    {label: 'Le contexte', content: <ContextSlide/>},
    {label: 'La consommation', content: <ConsumptionSlide/>},
    {label: 'Notre problématique', content: <QuestionSlide/>},
];

export default function PresentationPage() {
    const navigate = useNavigate();
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        function handleShortcut(event: KeyboardEvent) {
            const target = event.target;
            const isEditing = target instanceof HTMLElement
                && (target.isContentEditable || target.closest('input, textarea, select, [contenteditable="true"]'));

            if (isEditing || event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
            if ((event.code === 'Space' || event.key === ' ') && target instanceof HTMLElement && target.closest('button, a, summary')) return;

            if (event.code === 'ArrowRight') {
                event.preventDefault();
                setActiveSlide((current) => Math.min(current + 1, slides.length - 1));
            } else if (event.code === 'ArrowLeft') {
                event.preventDefault();
                setActiveSlide((current) => Math.max(current - 1, 0));
            } else if (event.code === 'Space' || event.key === ' ') {
                event.preventDefault();
                navigate(ROUTES.LOGIN);
            }
        }

        window.addEventListener('keydown', handleShortcut);
        return () => window.removeEventListener('keydown', handleShortcut);
    }, [navigate]);

    return (
        <main className="presentation">
            <section
                key={activeSlide}
                className={`presentation__stage${activeSlide > 0 ? ' presentation__stage--content' : ''}`}
                aria-live="polite"
                aria-label={`Diapositive ${activeSlide + 1} : ${slides[activeSlide].label}`}
            >
                {slides[activeSlide].content}
            </section>
        </main>
    );
}

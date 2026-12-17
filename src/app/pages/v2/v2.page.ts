import { Component, signal } from '@angular/core';
import { V2HeaderComponent, V2NavItem } from './components/v2-header/v2-header.component';
import { V2HeroComponent } from './components/v2-hero/v2-hero.component';
import { V2AboutComponent } from './components/v2-about/v2-about.component';
import { V2ServicesComponent, V2ServiceItem } from './components/v2-services/v2-services.component';
import { V2SolutionsComponent, V2SolutionItem, V2StepItem } from './components/v2-solutions/v2-solutions.component';
import { V2CtaComponent } from './components/v2-cta/v2-cta.component';
import { V2ContactComponent } from './components/v2-contact/v2-contact.component';
import { V2FooterComponent } from './components/v2-footer/v2-footer.component';

@Component({
  selector: 'app-v2-page',
  imports: [
    V2HeaderComponent,
    V2HeroComponent,
    V2AboutComponent,
    V2ServicesComponent,
    V2SolutionsComponent,
    V2CtaComponent,
    V2ContactComponent,
    V2FooterComponent,
  ],
  templateUrl: './v2.page.html',
  styleUrl: './v2.page.scss',
  host: {
    '(window:scroll)': 'onWindowScroll()',
  },
})
export class V2Page {
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly activeSection = signal('inicio');
  protected readonly currentYear = new Date().getFullYear();

  protected readonly navItems: V2NavItem[] = [
    { label: 'Inicio', id: 'inicio' },
    { label: 'Nosotros', id: 'nosotros' },
    { label: 'Servicios', id: 'servicios' },
    { label: 'Soluciones', id: 'soluciones' },
    { label: 'Contacto', id: 'contacto' },
  ];

  protected readonly services: V2ServiceItem[] = [
    { icon: 'code', title: 'Desarrollo de software', description: 'Creamos sistemas a medida que se adaptan a los procesos de tu negocio, con tecnología sólida y escalable.' },
    { icon: 'web', title: 'Aplicaciones web', description: 'Diseñamos plataformas web modernas, rápidas y seguras, pensadas para ofrecer una experiencia clara y efectiva.' },
    { icon: 'mobile', title: 'Soluciones digitales', description: 'Transformamos necesidades concretas en productos digitales funcionales que impulsan la productividad.' },
    { icon: 'server', title: 'Infraestructura y redes', description: 'Implementamos y administramos entornos confiables para que tu operación funcione con continuidad y seguridad.' },
    { icon: 'shield', title: 'Soporte y mantenimiento', description: 'Acompañamos cada solución con soporte técnico cercano, mejoras continuas y atención comprometida.' },
    { icon: 'chat', title: 'Asesoramiento tecnológico', description: 'Te ayudamos a tomar decisiones inteligentes, alineando la tecnología con los objetivos reales de tu empresa.' },
  ];

  protected readonly solutions: V2SolutionItem[] = [
    { title: 'Software pensado para tu negocio', description: 'No trabajamos con fórmulas genéricas. Cada solución se diseña a partir de tus procesos, tus desafíos y tus metas.' },
    { title: 'Tecnología que acompaña el crecimiento', description: 'Desarrollamos herramientas que evolucionan con tu empresa, preparadas para escalar y adaptarse al cambio.' },
    { title: 'Experiencia aplicada a resultados', description: 'Nuestra trayectoria nos permite resolver problemas complejos con criterio, claridad y enfoque práctico.' },
  ];

  protected readonly steps: V2StepItem[] = [
    { number: '01', title: 'Escuchamos', description: 'Conocemos tu negocio, tus objetivos y el desafío que querés resolver.' },
    { number: '02', title: 'Diseñamos', description: 'Definimos la solución más adecuada con una mirada técnica y estratégica.' },
    { number: '03', title: 'Desarrollamos', description: 'Construimos con calidad, claridad y foco en resultados reales.' },
    { number: '04', title: 'Acompañamos', description: 'Brindamos soporte y evolución continua para que tu solución siga creciendo.' },
  ];

  protected onNavigate(payload: { event: Event; id: string }): void {
    this.navigateTo(payload.event, payload.id);
  }

  protected toggleMenu(): void {
    this.menuOpen.update((v) => !v);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected navigateTo(event: Event, sectionId: string): void {
    event.preventDefault();
    this.closeMenu();
    const el = document.getElementById(sectionId);
    if (el) {
      const headerOffset = 88;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      this.activeSection.set(sectionId);
      history.pushState(null, '', `#${sectionId}`);
    }
  }

  protected onWindowScroll(): void {
    this.scrolled.set(window.scrollY > 12);
    this.syncActiveSection();
  }

  private syncActiveSection(): void {
    const ids = this.navItems.map((n) => n.id);
    const offset = 150;
    let current = 'inicio';
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) {
          current = id;
        }
      }
    }
    this.activeSection.set(current);
  }
}

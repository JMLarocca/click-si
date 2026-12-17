import { Component, signal } from '@angular/core';
import { V1HeaderComponent } from './components/v1-header/v1-header.component';
import { V1HeroComponent } from './components/v1-hero/v1-hero.component';
import { V1ServicesComponent, V1Service } from './components/v1-services/v1-services.component';
import { V1AboutComponent, V1Pillar } from './components/v1-about/v1-about.component';
import { V1CtaComponent } from './components/v1-cta/v1-cta.component';
import { V1ContactComponent } from './components/v1-contact/v1-contact.component';
import { V1FooterComponent } from './components/v1-footer/v1-footer.component';

@Component({
  selector: 'app-v1-page',
  imports: [V1HeaderComponent, V1HeroComponent, V1ServicesComponent, V1AboutComponent, V1CtaComponent, V1ContactComponent, V1FooterComponent],
  templateUrl: './v1.page.html',
  styleUrl: './v1.page.css',
  host: { '(window:scroll)': 'onWindowScroll()' },
})
export class V1Page {
  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly activeSection = signal('inicio');
  protected readonly currentYear = new Date().getFullYear();

  protected readonly services: V1Service[] = [
    { number: '01', title: 'Desarrollo de software a medida', description: 'Diseñamos y construimos aplicaciones personalizadas que se adaptan a la forma en que trabaja su negocio, desde sistemas de escritorio hasta plataformas web.', icon: 'code' },
    { number: '02', title: 'Soluciones web y aplicaciones', description: 'Creamos productos digitales modernos, escalables y fáciles de usar, pensados para resolver problemas reales y acompañar el crecimiento de su organización.', icon: 'web' },
    { number: '03', title: 'Consultoría tecnológica', description: 'Analizamos sus procesos y lo asesoramos para tomar decisiones tecnológicas acertadas, alineando la tecnología con los objetivos de su empresa.', icon: 'advisory' },
    { number: '04', title: 'Administración de redes', description: 'Implementamos y gestionamos infraestructuras de red confiables y seguras, para que su operación funcione con estabilidad y sin interrupciones.', icon: 'network' },
  ];

  protected readonly pillars: V1Pillar[] = [
    { title: 'Experiencia real', description: 'Más de tres décadas resolviendo desafíos tecnológicos en distintos rubros y escalas.' },
    { title: 'Trato cercano', description: 'Trabajamos junto a usted, entendiendo su negocio antes de proponer una solución.' },
    { title: 'Compromiso a largo plazo', description: 'Construimos relaciones duraderas basadas en la confianza, la calidad y los resultados.' },
  ];

  protected onNavigate(payload: { event: Event; id: string }): void { this.navigateTo(payload.event, payload.id); }
  protected toggleMenu(): void { this.menuOpen.update((v) => !v); }
  protected closeMenu(): void { this.menuOpen.set(false); }

  protected navigateTo(event: Event, sectionId: string): void {
    event.preventDefault();
    this.closeMenu();
    const el = document.getElementById(sectionId);
    if (el) {
      const headerOffset = 80;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      this.activeSection.set(sectionId);
      history.pushState(null, '', `#${sectionId}`);
    }
  }

  protected onWindowScroll(): void {
    this.scrolled.set(window.scrollY > 10);
    this.syncActiveSection();
  }

  private syncActiveSection(): void {
    const ids = ['inicio', 'servicios', 'nosotros', 'contacto'];
    const offset = 140;
    let current = 'inicio';
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) current = id;
      }
    }
    this.activeSection.set(current);
  }
}

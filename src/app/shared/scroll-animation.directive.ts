import { Directive, ElementRef, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[scrollAnimation]',
  standalone:false
})
export class ScrollAnimationDirective implements OnInit {
private observer: IntersectionObserver | undefined;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Cuando entra en vista, añadimos la clase de CSS
          this.renderer.addClass(this.el.nativeElement, 'fade-in');
          // Opcional: dejar de observar una vez que se animó
          this.observer?.unobserve(this.el.nativeElement);
        }
      });
    }, { threshold: 0.1 }); // Se activa cuando el 10% del elemento es visible

    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
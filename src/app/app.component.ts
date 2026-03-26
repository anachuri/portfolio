import { Component, AfterViewInit } from '@angular/core';

declare const THREE: any;

// Project interface
export interface Project {
  title: string;
  description: string;
  badge: string;
  technologies: string[];
  coverImage: string;          // image shown on the card
  carouselImages: string[];    // images for the modal
}

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements AfterViewInit {
  // ─── PROJECTS ───────────────────────────────────────────
  projects: Project[] = [
    {
      title: 'Sales System for Ice Cream Shop',
      description: 'Application for managing sales and adding products for an ice cream shop.',
      badge: 'Desktop App',
      technologies: ['Java', 'JavaFX', 'MySQL'],
      coverImage: 'assets/images/iceCreamPos/grafico.png', 
      carouselImages: [
        'assets/images/iceCreamPos/login.png',
        'assets/images/iceCreamPos/venta.png',         // Se quitó 'assets/' incorrecto, se puso la ruta completa
        'assets/images/iceCreamPos/producto.png',      // Se quitó 'src/'
        'assets/images/iceCreamPos/bajo-stock.png',    // Se quitó 'src/'
        'assets/images/iceCreamPos/auditoria.png',     // Se quitó 'src/'
        'assets/images/iceCreamPos/retiro.png',        // Se quitó 'src/'
        'assets/images/iceCreamPos/dashboard.png',     // Se quitó 'src/'
        'assets/images/iceCreamPos/cierre.png',        // Se quitó 'src/'
        'assets/images/iceCreamPos/grafico.png',       // Ruta corregida
      ]
    },
    // ── Add more projects here, copying the block above ──
    // {
    //   title: 'Another project',
    //   description: 'Description of the project.',
    //   badge: 'Web App',
    //   technologies: ['Angular', 'Spring Boot'],
    //   coverImage: 'assets/images/mi-imagen.png',
    //   carouselImages: ['assets/images/screen1.png', 'assets/images/screen2.png']
    // },
  ];

  // Selected project for the modal
  selectedProject: Project | null = null;

  openModal(project: Project): void {
    this.selectedProject = project;
  }

  // ─── CONTACT FORM ──────────────────────────────────────────
  contactForm = { name: '', email: '', phone: '', message: '' };
  formSuccess = false;
  formError   = false;

  onSubmit(): void {
    if (this.contactForm.name && this.contactForm.email && this.contactForm.message) {
      console.log('Form submitted:', this.contactForm);
      this.formSuccess = true;
      this.formError   = false;
      this.contactForm = { name: '', email: '', phone: '', message: '' };
    } else {
      this.formError   = true;
      this.formSuccess = false;
    }
  }

  // ─── THREE.JS SPHERE ─────────────────────────────────────
  ngAfterViewInit(): void {
    this.initSolarSphere();
  }

  private initSolarSphere(): void {
    const canvas = document.getElementById('solarSphere') as HTMLCanvasElement;
    if (!canvas || typeof THREE === 'undefined') return;

    const scene    = new THREE.Scene();
    const camera   = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.z = 3;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    const geometry          = new THREE.SphereGeometry(1, 128, 128);
    const position          = geometry.attributes['position'];
    const originalPositions = position.array.slice();

    const material = new THREE.MeshStandardMaterial({
      color: 0x2bff88,
      emissive: 0x1aff66,
      emissiveIntensity: 1,
      roughness: 0.3,
      metalness: 0.1
    });

    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);
    scene.add(new THREE.AmbientLight(0x2bff88, 0.4));
    const light = new THREE.PointLight(0x2bff88, 2, 10);
    light.position.set(2, 2, 2);
    scene.add(light);

    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const t   = clock.getElapsedTime();
      const arr = position.array;
      for (let i = 0; i < arr.length; i += 3) {
        const ox = originalPositions[i];
        const oy = originalPositions[i + 1];
        const oz = originalPositions[i + 2];
        const noise = Math.sin(ox * 4 + t * 2) * Math.sin(oy * 4 + t * 1.5) * Math.sin(oz * 4 + t * 2);
        arr[i]   = ox + ox * noise * 0.12;
        arr[i + 1] = oy + oy * noise * 0.12;
        arr[i + 2] = oz + oz * noise * 0.12;
      }
      position.needsUpdate       = true;
      sphere.rotation.y         += 0.002;
      material.emissiveIntensity = 1 + Math.sin(t * 3) * 0.4;
      renderer.render(scene, camera);
    };
    animate();

    window.addEventListener('resize', () => {
      renderer.setSize(canvas.clientWidth, canvas.clientHeight);
      camera.aspect = canvas.clientWidth / canvas.clientHeight;
      camera.updateProjectionMatrix();
    });
  }
}

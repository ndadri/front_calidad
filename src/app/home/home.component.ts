import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
 
  get isLoggedIn(): boolean {
  // Retorna true si hay un token, false si no
  return !!localStorage.getItem('token');
}
  username: string | null = '';

  isScrolled = false;
  activeGame = 0;
  hoveredNews = -1;
  particles: { x: number; y: number; delay: number; size: number }[] = [];

  sideNews = [
  { 
    title: 'JAMAS LUCHES A SOLAS // Tráiler de agente de ISO - VALORANT',
    // Usamos el ID del video de YouTube para el tráiler
    videoId: 'mDkaHeW8O1I', 
    // Imagen de miniatura oficial
    imageUrl: 'https://cmsassets.rgpub.io/sanity/images/ds7s0t2z/production/05232a52467d34d31846b9a89c891391741544a4-1280x720.jpg?fp-x=0.5&fp-y=0.5&w=480&h=270&q=80&auto=format'
  },
  { 
    title: 'Worlds 2024: El himno "Heavy Is The Crown" de Linkin Park',
    videoId: '5F6fE_w44w8',
    imageUrl: 'https://cmsassets.rgpub.io/sanity/images/ds7s0t2z/production/e7e8b6b15858004f1437a346e0333d45c8b74f32-3840x2160.jpg?fp-x=0.5&fp-y=0.5&w=480&h=270&q=80&auto=format'
  },
  { 
    title: 'LoL | Temporada 2024: Cinemática "Still Here"',
    videoId: 'ZHhReqfu66A',
    imageUrl: 'https://cmsassets.rgpub.io/sanity/images/ds7s0t2z/production/d3f749a2a97a3c3182103f15b80b721e06716a44-1920x1080.jpg?fp-x=0.5&fp-y=0.5&w=480&h=270&q=80&auto=format'
  },
];

  games = [
  {
    name: 'League of Legends',
    shortName: 'LOL',
    desc: 'El juego de estrategia multijugador más jugado del mundo. Compite con más de 150 campeones.',
    platforms: ['Windows', 'Mac'],
    url: 'https://www.leagueoflegends.com',
    gradient: 'linear-gradient(135deg, #0A1628 0%, #1A3A6B 50%, #C89B3C 100%)',
    // Arte oficial: Lux, Garen, etc.
    imageUrl: 'https://cmsassets.rgpub.io/sanity/images/ds7s0t2z/production/4836f6880056973e461b171f1f10901e16f31e9a-2880x1800.jpg?fp-x=0.5&fp-y=0.5&w=1200&h=750&q=80&auto=format'
  },
  {
    name: 'VALORANT',
    shortName: 'VAL',
    desc: 'El shooter táctico 5v5 con personajes únicos. Precisión y habilidades.',
    platforms: ['Windows'],
    url: 'https://playvalorant.com',
    gradient: 'linear-gradient(135deg, #0F0F0F 0%, #FF4655 50%, #1A1A1A 100%)',
    // Arte oficial: Jett, Phoenix, etc.
    imageUrl: 'https://cmsassets.rgpub.io/sanity/images/ds7s0t2z/production/ec6d19129532849d479c3d49e6d45903c7e7502c-1920x1080.jpg?fp-x=0.5&fp-y=0.5&w=1200&h=750&q=80&auto=format'
  },
  {
    name: 'Teamfight Tactics',
    shortName: 'TFT',
    desc: 'El auto battler estratégico. Posiciona tus campeones y sobrevive.',
    platforms: ['Windows', 'Mac', 'Mobile'],
    url: 'https://teamfighttactics.leagueoflegends.com',
    gradient: 'linear-gradient(135deg, #0A0F2C 0%, #4A3FA0 50%, #9B59B6 100%)',
    // Arte oficial con Minileyendas
    imageUrl: 'https://cmsassets.rgpub.io/sanity/images/ds7s0t2z/production/44e45d627c526848149e9e80a06803274f881b85-3840x2160.png?fp-x=0.5&fp-y=0.5&w=1200&h=750&q=80&auto=format'
  },
  {
    name: '2XKO',
    shortName: '2XKO',
    desc: 'El nuevo juego de lucha en el universo de LoL. Próximamente.',
    platforms: ['Windows', 'PlayStation', 'Xbox'],
    url: 'https://2xko.riotgames.com',
    gradient: 'linear-gradient(135deg, #0A0A1A 0%, #2D1B69 50%, #FF6B35 100%)',
    // Arte oficial: Ekko vs Ahri
    imageUrl: 'https://cmsassets.rgpub.io/sanity/images/ds7s0t2z/production/e736803df0b484a0d9223df40e0f3933c06637d9-2880x1800.jpg?fp-x=0.5&fp-y=0.5&w=1200&h=750&q=80&auto=format'
  }
];

  esportsStats = [
    { number: '180M+', label: 'JUGADORES ACTIVOS' },
    { number: '200+', label: 'PAISES ALCANZADOS' },
    { number: '5000+', label: 'RIOTERS GLOBALES' },
    { number: '15+', label: 'ANOS DE EXCELENCIA' }
  ];

  private carouselInterval: any;

  constructor(private router: Router, private sanitizer: DomSanitizer) {}

  getSafeVideoUrl(videoId: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}`);
  }

  ngOnInit(): void {
    this.username = localStorage.getItem('username');
    this.generateParticles();
    this.startCarouselAuto();
    this.username = localStorage.getItem('username');
  }
  // FUNCIÓN PARA SALIR
  logout(): void {
    localStorage.clear();
    window.location.reload();
  }
  
  ngOnDestroy(): void {
    if (this.carouselInterval) {
      clearInterval(this.carouselInterval);
    }
  }

  generateParticles(): void {
    for (let i = 0; i < 25; i++) {
      this.particles.push({
        x: Math.random() * 100,
        y: Math.random() * 100,
        delay: Math.random() * 5,
        size: Math.random() * 3 + 1
      });
    }
  }

  startCarouselAuto(): void {
    this.carouselInterval = setInterval(() => {
      this.activeGame = (this.activeGame + 1) % this.games.length;
    }, 4000);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > 80;
  }

  getNewsImgClass(i: number): string {
    return 'news-img-' + (i + 1);
  }

  setActiveGame(index: number): void {
    this.activeGame = index;
    clearInterval(this.carouselInterval);
    this.startCarouselAuto();
  }

  nextGame(): void {
    if (this.activeGame < this.games.length - 1) {
      this.setActiveGame(this.activeGame + 1);
    }
  }

  prevGame(): void {
    if (this.activeGame > 0) {
      this.setActiveGame(this.activeGame - 1);
    }
  }

  openLogin(): void {
    this.router.navigate(['/login']);
  }

  scrollToGames(): void {
    document.getElementById('juegos')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToNews(): void {
    document.getElementById('noticias')?.scrollIntoView({ behavior: 'smooth' });
  }
}
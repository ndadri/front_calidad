import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {

  isScrolled = false;
  activeGame = 0;
  hoveredNews = -1;
  particles: { x: number; y: number; delay: number; size: number }[] = [];

  sideNews = [
    { title: 'JAMAS LUCHES A SOLAS // Trailer de agente de Miks - VALORANT' },
    { title: 'First Stand 2026 — El torneo mas grande del año regresa' },
    { title: 'Actualizacion 3/2026 | Panorama del desarrollo de Riot Games' },
  ];

  games = [
    {
      name: 'League of Legends',
      shortName: 'LOL',
      desc: 'El juego de estrategia multijugador mas jugado del mundo. Compite con mas de 150 campeones.',
      platforms: ['Windows', 'Mac'],
      url: 'https://www.leagueoflegends.com',
      gradient: 'linear-gradient(135deg, #0A1628 0%, #1A3A6B 50%, #C89B3C 100%)'
    },
    {
      name: 'VALORANT',
      shortName: 'VAL',
      desc: 'El shooter tactico 5v5 con personajes unicos. Combina precision de armas con habilidades especiales.',
      platforms: ['Windows', 'PlayStation', 'Xbox'],
      url: 'https://playvalorant.com',
      gradient: 'linear-gradient(135deg, #0F0F0F 0%, #FF4655 50%, #1A1A1A 100%)'
    },
    {
      name: 'TFT',
      shortName: 'TFT',
      desc: 'Teamfight Tactics — El auto battler estrategico. Posiciona tus campeones y derrota a siete oponentes.',
      platforms: ['Windows', 'Mac', 'Mobile'],
      url: 'https://teamfighttactics.leagueoflegends.com',
      gradient: 'linear-gradient(135deg, #0A0F2C 0%, #4A3FA0 50%, #9B59B6 100%)'
    },
    {
      name: 'Wild Rift',
      shortName: 'WR',
      desc: 'La experiencia completa de LoL adaptada para moviles y consolas. Partidas rapidas y accion sin parar.',
      platforms: ['Mobile'],
      url: 'https://wildrift.leagueoflegends.com',
      gradient: 'linear-gradient(135deg, #0D1B1E 0%, #1B6B5A 50%, #2ECC71 100%)'
    },
    {
      name: 'Legends of Runeterra',
      shortName: 'LOR',
      desc: 'El juego de cartas estrategico ambientado en Runeterra. Crea mazos unicos y derrota a tus rivales.',
      platforms: ['Windows', 'Mobile'],
      url: 'https://playruneterra.com',
      gradient: 'linear-gradient(135deg, #1A0A0A 0%, #8B0000 50%, #D4AF37 100%)'
    },
    {
      name: '2XKO',
      shortName: '2XKO',
      desc: 'El nuevo juego de lucha de Riot Games basado en el universo de League of Legends. Proximamente.',
      platforms: ['Windows', 'PlayStation', 'Xbox'],
      url: 'https://2xko.riotgames.com',
      gradient: 'linear-gradient(135deg, #0A0A1A 0%, #2D1B69 50%, #FF6B35 100%)'
    }
  ];

  esportsStats = [
    { number: '180M+', label: 'JUGADORES ACTIVOS' },
    { number: '200+', label: 'PAISES ALCANZADOS' },
    { number: '5000+', label: 'RIOTERS GLOBALES' },
    { number: '15+', label: 'ANOS DE EXCELENCIA' }
  ];

  private carouselInterval: any;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.generateParticles();
    this.startCarouselAuto();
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
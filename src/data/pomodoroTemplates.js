// Bilimsel olarak kanıtlanmış Pomodoro şablonları
export const POMODORO_TEMPLATES = [
  {
    id: 'classic',
    name: 'Klasik Pomodoro',
    description: 'Francesco Cirillo tarafından geliştirilen orijinal teknik',
    workDuration: 25,
    shortBreak: 5,
    longBreak: 15,
    cyclesBeforeLongBreak: 4,
    scientific: 'Cirillo, F. (2006). The Pomodoro Technique'
  },
  {
    id: 'extended',
    name: 'Uzun Odaklanma',
    description: 'Derin çalışma için optimize edilmiş',
    workDuration: 50,
    shortBreak: 10,
    longBreak: 30,
    cyclesBeforeLongBreak: 3,
    scientific: 'Newport, C. (2016). Deep Work'
  },
  {
    id: 'ultradian',
    name: 'Ultradian Ritim',
    description: 'Doğal biyolojik ritme uygun 90 dakikalık döngü',
    workDuration: 90,
    shortBreak: 20,
    longBreak: 30,
    cyclesBeforeLongBreak: 2,
    scientific: 'Rossi, E. (1991). The 20 Minute Break'
  },
  {
    id: 'short-burst',
    name: 'Kısa Patlamalar',
    description: 'ADHD ve dikkat zorluğu yaşayanlar için',
    workDuration: 15,
    shortBreak: 3,
    longBreak: 10,
    cyclesBeforeLongBreak: 4,
    scientific: 'Barkley, R. (2015). Attention-Deficit Hyperactivity Disorder'
  }
];

export interface Tour {
  id: number
  name: string
  price: number
  type: string
  image: string
  images: string[]
  description: string
  characteristics: {
    duration: string
    groupSize: string
    accommodation: string
    meals: string
    transport: string
    difficulty: string
  }
}

export const tours: Tour[] = [
  {
    id: 1,
    name: 'Калининград',
    price: 28000,
    type: 'Экскурсионный',
    image: '/images/mid/kaliningrad.png',
    images: [
      '/images/mid/kaliningrad.png',
      '/images/header/logo.jpg',
      '/images/mid/unnamed.jpg'
    ],
    description: 'Калининград — уникальный город России, расположенный на берегу Балтийского моря. Здесь переплетаются немецкая и русская культура, создавая неповторимую атмосферу.',
    characteristics: {
      duration: '5 дней / 4 ночи',
      groupSize: 'до 15 человек',
      accommodation: 'Отель 3*',
      meals: 'Завтраки',
      transport: 'Автобус + авиа',
      difficulty: 'Лёгкий'
    }
  },
  {
    id: 2,
    name: 'Адыгея',
    price: 25000,
    type: 'Активный',
    image: '/images/mid/Адыгея.jpg',
    images: [
      '/images/mid/Адыгея.jpg',
      '/images/mid/Алтай.jpg',
      '/images/mid/Байкал.jpg'
    ],
    description: 'Адыгея — край горных вершин, водопадов и термальных источников. Идеальное место для активного отдыха и пеших походов.',
    characteristics: {
      duration: '7 дней / 6 ночей',
      groupSize: 'до 12 человек',
      accommodation: 'Турбаза',
      meals: 'Полный пансион',
      transport: 'Автобус',
      difficulty: 'Средний'
    }
  },
  {
    id: 3,
    name: 'Алтай',
    price: 35000,
    type: 'Экскурсионный',
    image: '/images/mid/Алтай.jpg',
    images: [
      '/images/mid/Алтай.jpg',
      '/images/mid/Байкал.jpg',
      '/images/mid/Камчатка.jpeg'
    ],
    description: 'Алтай — место силы с невероятной природой: бирюзовые реки, заснеженные вершины и древние курганы.',
    characteristics: {
      duration: '10 дней / 9 ночей',
      groupSize: 'до 10 человек',
      accommodation: 'Палатки + гостиница',
      meals: 'Завтраки и ужины',
      transport: 'Авиа + внедорожник',
      difficulty: 'Средний'
    }
  },
  {
    id: 4,
    name: 'Байкал',
    price: 40000,
    type: 'Экотуризм',
    image: '/images/mid/Байкал.jpg',
    images: [
      '/images/mid/Байкал.jpg',
      '/images/mid/Карелия.jpg',
      '/images/mid/Сахалин.jpeg'
    ],
    description: 'Байкал — самое глубокое озеро в мире, священное море с кристально чистой водой и уникальной природой.',
    characteristics: {
      duration: '8 дней / 7 ночей',
      groupSize: 'до 8 человек',
      accommodation: 'Гостевой дом',
      meals: 'Полный пансион',
      transport: 'Авиа + катер',
      difficulty: 'Лёгкий'
    }
  },
  {
    id: 5,
    name: 'Владивосток',
    price: 45000,
    type: 'Пляжный',
    image: '/images/mid/Владивосток.jpg',
    images: [
      '/images/mid/Владивосток.jpg',
      '/images/mid/Ливадия.jpg',
      '/images/mid/unnamed.jpg'
    ],
    description: 'Владивосток — город на краю земли, где встречаются Россия и Азия. Мосты, океан и морепродукты.',
    characteristics: {
      duration: '6 дней / 5 ночей',
      groupSize: 'до 20 человек',
      accommodation: 'Отель 4*',
      meals: 'Завтраки',
      transport: 'Авиа',
      difficulty: 'Лёгкий'
    }
  },
  {
    id: 6,
    name: 'Камчатка',
    price: 60000,
    type: 'Экотуризм',
    image: '/images/mid/Камчатка.jpeg',
    images: [
      '/images/mid/Камчатка.jpeg',
      '/images/mid/Алтай.jpg',
      '/images/mid/Байкал.jpg'
    ],
    description: 'Камчатка — край вулканов, гейзеров и медведей. Одно из самых диких и красивых мест на планете.',
    characteristics: {
      duration: '12 дней / 11 ночей',
      groupSize: 'до 6 человек',
      accommodation: 'Палатки + база',
      meals: 'Полный пансион',
      transport: 'Авиа + вертолёт',
      difficulty: 'Высокий'
    }
  },
  {
    id: 7,
    name: 'Карелия',
    price: 30000,
    type: 'Экскурсионный',
    image: '/images/mid/Карелия.jpg',
    images: [
      '/images/mid/Карелия.jpg',
      '/images/mid/Байкал.jpg',
      '/images/mid/Калининград.png'
    ],
    description: 'Карелия — край тысячи озёр, северной природы и древних монастырей. Русская Финляндия.',
    characteristics: {
      duration: '5 дней / 4 ночи',
      groupSize: 'до 15 человек',
      accommodation: 'Коттедж',
      meals: 'Завтраки',
      transport: 'Поезд + автобус',
      difficulty: 'Лёгкий'
    }
  },
  {
    id: 8,
    name: 'Сахалин',
    price: 55000,
    type: 'Экотуризм',
    image: '/images/mid/Сахалин.jpeg',
    images: [
      '/images/mid/Сахалин.jpeg',
      '/images/mid/Камчатка.jpeg',
      '/images/mid/Владивосток.jpg'
    ],
    description: 'Сахалин — остров на краю России с уникальной природой, маяками и японским наследием.',
    characteristics: {
      duration: '9 дней / 8 ночей',
      groupSize: 'до 10 человек',
      accommodation: 'Гостиница',
      meals: 'Полный пансион',
      transport: 'Авиа + внедорожник',
      difficulty: 'Средний'
    }
  },
  {
    id: 9,
    name: 'Сочи',
    price: 100000,
    type: 'Пляжный',
    image: '/images/mid/unnamed.jpg',
    images: [
      '/images/mid/unnamed.jpg',
      '/images/mid/Ливадия.jpg',
      '/images/mid/Владивосток.jpg'
    ],
    description: 'Сочи — курортная столица России с пальмами, морем и горнолыжными курортами.',
    characteristics: {
      duration: '7 дней / 6 ночей',
      groupSize: 'до 25 человек',
      accommodation: 'Отель 5*',
      meals: 'Всё включено',
      transport: 'Авиа',
      difficulty: 'Лёгкий'
    }
  },
  {
    id: 10,
    name: 'Дербент',
    price: 99999,
    type: 'Активный',
    image: '/images/mid/Дербент.jpg',
    images: [
      '/images/mid/Дербент.jpg',
      '/images/mid/Адыгея.jpg',
      '/images/mid/Алтай.jpg'
    ],
    description: 'Дербент — один из древнейших городов мира с богатой историей и кавказским гостеприимством.',
    characteristics: {
      duration: '6 дней / 5 ночей',
      groupSize: 'до 12 человек',
      accommodation: 'Гостевой дом',
      meals: 'Завтраки и ужины',
      transport: 'Авиа + автобус',
      difficulty: 'Средний'
    }
  },
  {
    id: 11,
    name: 'Ливадия',
    price: 25000,
    type: 'Пляжный',
    image: '/images/mid/Ливадия.jpg',
    images: [
      '/images/mid/Ливадия.jpg',
      '/images/mid/unnamed.jpg',
      '/images/mid/Владивосток.jpg'
    ],
    description: 'Ливадия — жемчужина Крыма с императорским дворцом и лазурным морем.',
    characteristics: {
      duration: '7 дней / 6 ночей',
      groupSize: 'до 20 человек',
      accommodation: 'Санаторий',
      meals: 'Полный пансион',
      transport: 'Авиа + трансфер',
      difficulty: 'Лёгкий'
    }
  }
]
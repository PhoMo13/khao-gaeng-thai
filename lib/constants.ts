export const RESTAURANT = {
  name: 'Khao Gaeng Thai',
  tagline: 'Bangkok Street Food. Leeds Market.',
  address: 'Unit 1, 1904 Hall, Leeds Kirkgate Market',
  city: 'Leeds LS2 7HY',
  phone: '0113 345 1750',
  email: 'khoagaengthai@gmail.com',
  instagram: 'https://www.instagram.com/khaogaengthai/',
  facebook: 'https://www.facebook.com/khaogaengthai/',
  uberEats: 'https://www.ubereats.com/gb/store/khao-gaeng-thai/-_CWTZ2TQNCWbY00mzS1MA',
  deliveroo: 'https://deliveroo.co.uk/menu/leeds/leeds-city-centre/khao-gaeng-thai',
  tripadvisor: 'https://www.tripadvisor.co.uk/Restaurant_Review-g186411-d10627631-Reviews-Khao_Gaeng_Thai-Leeds_West_Yorkshire_England.html',
  mapsUrl: 'https://maps.google.com/?q=Unit+1+1904+Hall+Leeds+Kirkgate+Market+LS2+7HY',
  mapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2356.8!2d-1.5394!3d53.7974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48795c1d14e37d5b%3A0x4e9f5b7e8a1c2d3e!2sLeeds+Kirkgate+Market!5e0!3m2!1sen!2suk!4v1234567890',
  ratings: {
    tripadvisor: '4.5',
    uberEats: '4.7',
    reviews: '400+',
  }
}

export const HOURS = [
  { day: 'Monday',    open: '10:00am', close: '5:00pm', closed: false },
  { day: 'Tuesday',   open: '10:00am', close: '5:00pm', closed: false },
  { day: 'Wednesday', open: '10:00am', close: '5:00pm', closed: false },
  { day: 'Thursday',  open: '10:00am', close: '5:00pm', closed: false },
  { day: 'Friday',    open: '10:00am', close: '5:00pm', closed: false },
  { day: 'Saturday',  open: '10:00am', close: '5:00pm', closed: false },
  { day: 'Sunday',    open: '',        close: '',        closed: true  },
]

export const MENU = [
  {
    category: 'Chicken Rice Box',
    items: [
      { name: 'Khao Gai Tod', subtitle: 'Crispy Chicken Rice', description: 'Crispy chicken served with rice, cucumber and sweet chilli sauce', price: '£10.95' },
      { name: 'Khao Mun Gai', subtitle: 'Hainanese Chicken Rice', description: 'Chicken served with garlic and ginger rice, cucumber and soybean sauce', price: '£10.95' },
      { name: 'Khao Yum Gai Zabb', subtitle: 'Spicy Crispy Chicken Rice', description: 'Signature zabb rice loaded with crispy chicken, special spicy sauce and shallot', price: '£11.95' },
    ]
  },
  {
    category: 'Thai Curry Box',
    items: [
      { name: 'Gaeng Keaw Wan', subtitle: 'Thai Green Curry', description: 'Thai green curry with vegetables and bamboo shoot, served with boiled rice', price: '£9.95' },
      { name: 'Gaeng Panag', subtitle: 'Thai Panang Curry', description: 'Thai panang aromatic curry with green beans, served with boiled rice', price: '£9.95' },
      { name: 'Gaeng Dang', subtitle: 'Thai Red Curry', description: 'Thai red curry with vegetables and bamboo shoot, served with boiled rice', price: '£9.95' },
      { name: 'Gaeng Massaman', subtitle: 'Thai Massaman Curry', description: 'Thai massaman curry with vegetables and peanuts, served with boiled rice', price: '£9.95' },
    ]
  },
  {
    category: 'Thai Noodle Box',
    items: [
      { name: 'Pad Thai Boran', subtitle: '', description: 'Stir fried rice noodles with egg, vegetables and peanuts in our ancient Pad Thai sauce', price: '£9.95' },
      { name: 'Pad Si Aew', subtitle: '', description: 'Stir fried rice noodles with egg and vegetables in dark soy sauce', price: '£9.95' },
      { name: 'Pad Kee Mow', subtitle: 'Drunken Noodles', description: 'Spicy stir fried rice noodles with basil and vegetables', price: '£9.95' },
      { name: 'Pad Chow Mein', subtitle: '', description: 'Stir fried yellow noodles and vegetables in soya sauce', price: '£9.95' },
      { name: 'Guay Tiew Tom Yam', subtitle: '', description: 'Rice noodle and bean sprout in hot and spicy soup', price: '£11.95' },
      { name: 'Guay Tiew', subtitle: '', description: 'Rice noodle, bean sprout and crispy garlic in soup', price: '£11.95' },
    ]
  },
  {
    category: 'Tam Sung — Mains',
    items: [
      { name: 'Gra Prao', subtitle: '', description: 'Classic stir fry with chilli, garlic, basil and vegetables, served with boiled rice', price: '£9.95' },
      { name: 'Khao Pad', subtitle: 'Fried Rice', description: 'Stir fried rice with egg and vegetables', price: '£9.95' },
      { name: 'Gra Tiem', subtitle: '', description: 'Stir fry with garlic and pepper sauce, served with boiled rice', price: '£9.95' },
    ]
  },
  {
    category: 'Starters & Snacks',
    items: [
      { name: 'Satay Gai', subtitle: 'Four Pieces', description: 'Grilled chicken skewers with peanut sauce', price: '£5.95' },
      { name: 'Moo Ping', subtitle: '', description: 'Grilled pork skewers, Thai street food style', price: '£5.95' },
      { name: 'Gong Hom Pa', subtitle: 'Four Pieces', description: 'Crispy prawn rolls', price: '£5.95' },
      { name: 'Poh Piah Tod', subtitle: 'Three Pieces', description: 'Crispy spring rolls', price: '£5.50' },
      { name: 'Wonton', subtitle: 'Five Pieces', description: 'Crispy wontons', price: '£5.95' },
      { name: 'Flaming Chickens', subtitle: '', description: 'Crispy fried chicken pieces with spicy sauce', price: '£5.95' },
      { name: 'Tom Yum', subtitle: '', description: 'Classic hot and sour Thai soup', price: '£6.95' },
      { name: 'Tom Kha', subtitle: '', description: 'Creamy coconut milk soup with galangal and lemongrass', price: '£6.95' },
      { name: 'Som Tam', subtitle: 'Papaya Salad', description: 'Fresh papaya salad with peanuts, garlic and chilli', price: '£10.95' },
    ]
  },
]

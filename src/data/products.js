import syltherine from '../assets/images/product-syltherine.jpg'
import leviosa from '../assets/images/product-leviosa.jpg'
import lolito from '../assets/images/product-lolito.jpg'
import respira from '../assets/images/product-respira.jpg'
import grifo from '../assets/images/product-grifo.jpg'
import muggo from '../assets/images/product-muggo.jpg'
import pingky from '../assets/images/product-pingky.jpg'
import potty from '../assets/images/product-potty.jpg'

export const products = [
  {
    id: 'syltherine',
    name: 'Syltherine',
    description: 'Stylish cafe chair',
    price: 2500000,
    originalPrice: 3500000,
    badge: { label: '-30%', type: 'discount' },
    image: syltherine,
  },
  {
    id: 'leviosa',
    name: 'Leviosa',
    description: 'Stylish cafe chair',
    price: 2500000,
    image: leviosa,
  },
  {
    id: 'lolito',
    name: 'Lolito',
    description: 'Luxury big sofa',
    price: 7000000,
    originalPrice: 14000000,
    badge: { label: '-50%', type: 'discount' },
    image: lolito,
  },
  {
    id: 'respira',
    name: 'Respira',
    description: 'Outdoor bar table and stool',
    price: 500000,
    badge: { label: 'New', type: 'new' },
    image: respira,
  },
  {
    id: 'grifo',
    name: 'Grifo',
    description: 'Night lamp',
    price: 1500000,
    image: grifo,
  },
  {
    id: 'muggo',
    name: 'Muggo',
    description: 'Small mug',
    price: 150000,
    badge: { label: 'New', type: 'new' },
    image: muggo,
  },
  {
    id: 'pingky',
    name: 'Pingky',
    description: 'Cute bed set',
    price: 7000000,
    originalPrice: 14000000,
    badge: { label: '-50%', type: 'discount' },
    image: pingky,
  },
  {
    id: 'potty',
    name: 'Potty',
    description: 'Minimalist flower pot',
    price: 500000,
    badge: { label: 'New', type: 'new' },
    image: potty,
  },
]

export function formatPrice(value) {
  return `Rp ${value.toLocaleString('id-ID')}`
}

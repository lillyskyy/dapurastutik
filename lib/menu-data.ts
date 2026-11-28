export type MenuItem = {
  id: string
  name: string
  description: string
  price: string
  image: string
  category: 'Makanan Berat' | 'Nasi Box' | 'Snack'
  portion?: string
  note?: string
}

const photo = (id: string, width = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`

export const heavyMeals: MenuItem[] = [
  { id: 'gulai-kambing', name: 'Gulai Kambing', description: '1 kg daging kambing', price: 'Rp250.000', image: photo('photo-1545247181-516773cae754'), category: 'Makanan Berat' },
  { id: 'rawon-iga', name: 'Rawon Iga', description: '1 kg iga sapi, rawon, tauge, sambal, dan jeruk', price: 'Rp250.000', image: photo('photo-1565299624946-b28f40a0ae38'), category: 'Makanan Berat' },
  { id: 'sop-buntut', name: 'Sop Buntut', description: '1 kg buntut sapi, kentang, dan wortel', price: 'Rp250.000', image: photo('photo-1547592180-85f173990554'), category: 'Makanan Berat' },
  { id: 'soto-ayam-kampung', name: 'Soto Ayam Kampung', description: '1 ekor ayam kampung, soun, tauge, sambal, jeruk, dan kerupuk udang', portion: '10–15 porsi', price: 'Rp200.000', image: photo('photo-1569718212165-3a8278d5f624'), category: 'Makanan Berat' },
  { id: 'soto-ayam-negeri', name: 'Soto Ayam Negeri', description: '1 ekor ayam negeri', portion: '10–15 porsi', price: 'Rp150.000', image: photo('photo-1569718212165-3a8278d5f624'), category: 'Makanan Berat' },
  { id: 'opor-kampung', name: 'Opor Ayam Kampung', description: 'Ayam kampung dan telur', portion: '10–12 potong ayam', price: 'Rp200.000', image: photo('photo-1604908176997-125f25cc6f3d'), category: 'Makanan Berat' },
  { id: 'opor-negeri', name: 'Opor Ayam Negeri', description: 'Ayam negeri dan telur', portion: '10–12 potong ayam', price: 'Rp150.000', image: photo('photo-1604908176997-125f25cc6f3d'), category: 'Makanan Berat' },
  { id: 'lontong-cap-go-meh', name: 'Lontong Cap Go Meh', description: 'Opor ayam, sambal goreng ati ampela, lodeh terong, sate abeng, lontong, dan bubuk kedelai', portion: 'Paket 20 porsi', price: 'Rp25.000/porsi', note: 'Minimum 20 porsi · Total Rp500.000', image: photo('photo-1512621776951-a57141f2eefd'), category: 'Makanan Berat' },
]

export const riceBoxes: MenuItem[] = [
  { id: 'paket-a', name: 'Paket A · Ayam Remes', description: 'Nasi putih, ayam remes, kentang balado, mie goreng, dan kerupuk.', portion: 'Ayam 1 ekor (4 potong)', price: 'Rp30.000/box', image: photo('photo-1546069901-ba9599a7e63c'), category: 'Nasi Box' },
  { id: 'paket-b', name: 'Paket B · Nasi Kuning Ayam', description: 'Nasi kuning, ayam goreng kremes, perkedel, tempe orek, telur dadar, sambal, dan kerupuk.', portion: 'Ayam 1 ekor (4 potong)', price: 'Rp35.000/box', image: photo('photo-1512058564366-18510be2db19'), category: 'Nasi Box' },
  { id: 'paket-c', name: 'Paket C · Nasi Kuning Empal', description: 'Nasi kuning, empal daging, perkedel, tempe orek, telur dadar, sambal, dan kerupuk.', portion: 'Daging 1 kg (15 potong)', price: 'Rp40.000/box', image: photo('photo-1512058564366-18510be2db19'), category: 'Nasi Box' },
  { id: 'paket-d', name: 'Paket D · Ayam Bakar', description: 'Nasi putih, ayam bakar, tahu goreng, tempe goreng, kerupuk, sambal, dan lalapan.', portion: 'Ayam 1 ekor (4 potong)', price: 'Rp30.000/box', image: photo('photo-1546069901-ba9599a7e63c'), category: 'Nasi Box' },
]

export const snacks: MenuItem[] = [
  { id: 'siomay', name: 'Siomay', description: '5 siomay, 1 tahu, 1 pare, dan 1 kol', price: 'Rp20.000/porsi', image: photo('photo-1563245372-f21724e3856d'), category: 'Snack' },
  { id: 'otak-otak', name: 'Otak-Otak Tenggiri', description: '5 pcs', price: 'Rp25.000/porsi', image: photo('photo-1562802378-063ec186a863'), category: 'Snack' },
  { id: 'risol', name: 'Risol', description: 'Isi ayam dan sayur', price: 'Rp3.000/pcs', image: photo('photo-1601050690597-df0568f70950'), category: 'Snack' },
  { id: 'lemper', name: 'Lemper Ayam', description: 'Isi ayam', price: 'Rp3.000/pcs', image: photo('photo-1604908176997-125f25cc6f3d'), category: 'Snack' },
  { id: 'arem-ayam', name: 'Arem-Arem Ayam', description: 'Isi sayur dan ayam', price: 'Rp4.000/pcs', image: photo('photo-1601050690597-df0568f70950'), category: 'Snack' },
  { id: 'arem-daging', name: 'Arem-Arem Daging', description: 'Isi daging', price: 'Rp5.000/pcs', image: photo('photo-1601050690597-df0568f70950'), category: 'Snack' },
  { id: 'putri-ayu', name: 'Kue Putri Ayu', description: 'Kue tradisional lembut dengan kelapa', price: 'Rp3.000/pcs', image: photo('photo-1563805042-7684c019e1cb'), category: 'Snack' },
  { id: 'dadar-gulung', name: 'Dadar Gulung', description: 'Kue dadar gulung tradisional', price: 'Rp3.000/pcs', image: photo('photo-1563805042-7684c019e1cb'), category: 'Snack' },
  { id: 'peyek-kacang', name: 'Peyek Kacang', description: 'Kemasan toples 5 liter', price: 'Rp50.000/toples', image: photo('photo-1626082927389-6cd097cdc6ec'), category: 'Snack' },
  { id: 'peyek-teri', name: 'Peyek Teri', description: 'Kemasan toples 5 liter', price: 'Rp50.000/toples', image: photo('photo-1626082927389-6cd097cdc6ec'), category: 'Snack' },
]

export function whatsappLink(message: string) {
  return `https://wa.me/628561233811?text=${encodeURIComponent(message)}`
}

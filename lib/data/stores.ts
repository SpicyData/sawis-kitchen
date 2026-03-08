import { Supermarket } from '@/lib/types'

export const supermarkets: Supermarket[] = [
  // UK
  { id: 's1', name: 'Tesco', region: 'uk', type: 'supermarket', website: 'tesco.com', notes: 'World foods aisle for basics: coconut milk, fish sauce, curry paste, lemongrass.' },
  { id: 's2', name: 'Sainsbury\'s', region: 'uk', type: 'supermarket', website: 'sainsburys.co.uk', notes: 'Good Thai basics selection. Taste The Difference range includes coconut milk.' },
  { id: 's3', name: 'ASDA', region: 'uk', type: 'supermarket', notes: 'Budget-friendly Thai basics. Check World Foods aisle.' },
  { id: 's4', name: 'Waitrose', region: 'uk', type: 'supermarket', website: 'waitrose.com', notes: 'Higher quality selection. Good for fresh lemongrass, kaffir lime leaves.' },
  { id: 's5', name: 'Whole Foods Market', region: 'uk', type: 'supermarket', notes: 'Organic Thai ingredients, fresh galangal. London locations only.' },
  { id: 's6', name: 'Wing Yip', region: 'uk', type: 'asian-grocery', website: 'wingyip.com', notes: 'The largest Chinese/Asian supermarket in the UK. Birmingham, London, Manchester, Croydon. Full range of Thai ingredients.' },
  { id: 's7', name: 'Loon Fung', region: 'uk', type: 'asian-grocery', notes: 'London-based, Gerrard Street and other London locations. Excellent fresh Thai herbs.' },
  { id: 's8', name: 'See Woo', region: 'uk', type: 'asian-grocery', notes: 'London and Glasgow. Good fresh and dried Thai ingredients.' },
  { id: 's9', name: 'New Loon Moon', region: 'uk', type: 'asian-grocery', notes: 'Chinatown, London. Excellent for fresh Thai herbs including holy basil.' },
  { id: 's10', name: 'Thai Food Online', region: 'uk', type: 'online', website: 'thaifoodonline.co.uk', notes: 'Specialist UK Thai grocery delivery. Full range including hard-to-find fresh ingredients.' },
  { id: 's11', name: 'Ocado', region: 'uk', type: 'online', website: 'ocado.com', notes: 'Good range of Thai basics delivered. Stocks Aroy-D and Mae Ploy products.' },

  // Singapore
  { id: 's12', name: 'NTUC FairPrice', region: 'singapore', type: 'supermarket', website: 'fairprice.com.sg', notes: 'Nationwide. Largest supermarket chain. Full Thai ingredient range including fresh herbs.' },
  { id: 's13', name: 'Cold Storage', region: 'singapore', type: 'supermarket', website: 'coldstorage.com.sg', notes: 'Premium supermarket. Good imported Thai brands and organic options.' },
  { id: 's14', name: 'Giant', region: 'singapore', type: 'supermarket', notes: 'Budget-friendly. Good for Thai pantry staples in bulk.' },
  { id: 's15', name: 'Sheng Siong', region: 'singapore', type: 'supermarket', website: 'shengsiong.com.sg', notes: 'HDB-focused stores. Excellent fresh Thai produce and affordable pricing.' },
  { id: 's16', name: 'Mustafa Centre', region: 'singapore', type: 'supermarket', notes: 'Little India, open 24 hours. Vast selection of Asian ingredients including Thai specialty items.' },
  { id: 's17', name: 'Tekka Market', region: 'singapore', type: 'market', notes: 'Wet market in Little India. Fresh Thai herbs, galangal, kaffir lime leaves, lemongrass at excellent prices.' },
  { id: 's18', name: 'Chinatown Complex Market', region: 'singapore', type: 'market', notes: 'Huge wet market in Chinatown. Everything you need for Thai cooking, very affordable.' },
  { id: 's19', name: 'RedMart (Lazada)', region: 'singapore', type: 'online', website: 'redmart.lazada.com.sg', notes: 'Online grocery delivery. Good Thai pantry staples.' },
  { id: 's20', name: 'HonestBee', region: 'singapore', type: 'online', notes: 'Delivery from multiple supermarkets. Useful for comparing availability.' },
]

export const getStoresByRegion = (region: string) =>
  supermarkets.filter(s => s.region === region)

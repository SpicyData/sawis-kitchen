import { EcoTip, SeasonalIngredient } from '@/lib/types'

export const ecoTips: EcoTip[] = [
  {
    id: 'eco1',
    title: 'Zero-Waste Thai Cooking',
    description: 'Use lemongrass trimmings and kaffir lime leaves to make Thai-spiced stock. Nothing goes to waste.',
    icon: '🌿',
    category: 'food-waste',
  },
  {
    id: 'eco2',
    title: 'Grow Your Own Herbs',
    description: 'Thai basil, coriander and chillies all thrive on a kitchen windowsill. Cut costs and reduce food miles dramatically.',
    icon: '🌱',
    category: 'sourcing',
  },
  {
    id: 'eco3',
    title: 'Batch Cook & Freeze',
    description: 'Thai curries and soups freeze beautifully. Cook a double batch on Sunday and freeze individual portions for the whole week.',
    icon: '🥡',
    category: 'cooking',
  },
  {
    id: 'eco4',
    title: 'Reusable Produce Bags',
    description: 'Bring mesh produce bags for fresh herbs and vegetables. Avoid single-use plastic bags for your Thai ingredients.',
    icon: '♻️',
    category: 'packaging',
  },
  {
    id: 'eco5',
    title: 'Buy Seasonal Vegetables',
    description: 'Swap out-of-season Thai vegetables for local seasonal ones. Butternut squash replaces Thai pumpkin in autumn/winter.',
    icon: '🥬',
    category: 'seasonal',
  },
  {
    id: 'eco6',
    title: 'Compost Aromatics',
    description: 'Lemongrass stalks, galangal pieces and lime leaves that were cooked whole are perfect for the compost bin.',
    icon: '🌍',
    category: 'food-waste',
  },
  {
    id: 'eco7',
    title: 'Choose Sustainable Seafood',
    description: 'For Tom Yum, choose MSC-certified prawns or UK-caught prawns. Avoid farmed shrimp with poor welfare standards.',
    icon: '🐟',
    category: 'sourcing',
  },
  {
    id: 'eco8',
    title: 'Reduce Meat Intake',
    description: 'Thai cuisine has incredible vegan dishes. Try replacing chicken with tofu, jackfruit or mushrooms once a week.',
    icon: '🥦',
    category: 'sourcing',
  },
  {
    id: 'eco9',
    title: 'Steel Wok for Life',
    description: 'A quality carbon steel wok outlasts non-stick pans by decades. Season it properly and it will cook better every year.',
    icon: '🫕',
    category: 'cooking',
  },
  {
    id: 'eco10',
    title: 'Buy in Bulk',
    description: 'Rice, fish sauce, coconut milk and dried spices are cheaper and more eco-friendly in large quantities. Share with a neighbour.',
    icon: '🛒',
    category: 'packaging',
  },
]

export const seasonalIngredients: SeasonalIngredient[] = [
  // UK Seasonal
  { name: 'Butternut Squash', months: [9, 10, 11, 12], region: 'uk', tip: 'Perfect Thai pumpkin substitute in autumn curries and soups.' },
  { name: 'Courgette', months: [6, 7, 8, 9], region: 'uk', tip: 'Add to green curry or stir-fry in summer.' },
  { name: 'Pak Choi', months: [4, 5, 6, 9, 10, 11], region: 'uk', tip: 'UK-grown pak choi available spring and autumn. Swap in any stir-fry.' },
  { name: 'Spring Onion', months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], region: 'uk', tip: 'Year-round UK crop. Use generously in larb and noodle dishes.' },
  { name: 'Cucumber', months: [6, 7, 8, 9], region: 'uk', tip: 'UK cucumbers are excellent in summer. Use in satay accompaniments.' },
  { name: 'Asparagus', months: [4, 5, 6], region: 'uk', tip: 'British asparagus in season — stir-fry Thai style with garlic and fish sauce.' },
  { name: 'Mushrooms', months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], region: 'uk', tip: 'UK cultivated mushrooms year-round. Wild mushrooms in autumn.' },

  // Singapore Seasonal
  { name: 'Morning Glory', months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], region: 'singapore', tip: 'Year-round in Singapore. Always fresh and cheap at wet markets.' },
  { name: 'Mango', months: [3, 4, 5, 6, 7], region: 'singapore', tip: 'Best Thai mango varieties arrive March–July. Perfect for sticky rice dessert.' },
  { name: 'Rambutan', months: [6, 7, 12], region: 'singapore', tip: 'In season twice a year. Eat fresh as a palate cleanser after spicy Thai food.' },
  { name: 'Long Bean', months: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], region: 'singapore', tip: 'Always available. Essential in Som Tum and stir-fries.' },
]

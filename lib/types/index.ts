// ─── Recipe Types ─────────────────────────────────────────────────────────────

export type DietTag =
  | 'vegan'
  | 'vegetarian'
  | 'gluten-free'
  | 'dairy-free'
  | 'low-carb'
  | 'high-protein'
  | 'weight-loss'
  | 'keto'

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'dessert'

export type DifficultyLevel = 'easy' | 'medium' | 'hard'

export interface NutritionInfo {
  calories: number
  protein:  number
  carbs:    number
  fat:      number
  fiber:    number
}

export interface RecipeIngredient {
  ingredientId: string
  name:         string
  amount:       number
  unit:         string
  note?:        string
  optional?:    boolean
}

export interface CookingStep {
  stepNumber:    number
  instruction:   string
  durationMins?: number
  tip?:          string
}

export interface Recipe {
  id:            string
  slug:          string
  title:         string
  titleThai?:    string
  description:   string
  heroImage:     string
  mealType:      MealType[]
  dietTags:      DietTag[]
  difficulty:    DifficultyLevel
  prepTimeMins:  number
  cookTimeMins:  number
  totalTimeMins: number
  servings:      number
  nutrition:     NutritionInfo
  ingredients:   RecipeIngredient[]
  steps:         CookingStep[]
  region:        string
  ecoScore:      1 | 2 | 3 | 4 | 5
  featured:      boolean
  rating:        number
  createdAt:     string
}

// ─── Ingredient Types ─────────────────────────────────────────────────────────

export type Region = 'uk' | 'singapore' | 'worldwide'

export type IngredientCategory =
  | 'protein'
  | 'vegetable'
  | 'herb'
  | 'spice'
  | 'sauce'
  | 'carb'
  | 'dairy-alt'
  | 'fruit'
  | 'noodle'

export interface StoreAvailability {
  region:       Region
  stores:       string[]
  onlineLinks?: string[]
  notes?:       string
}

export interface Ingredient {
  id:           string
  name:         string
  nameThai?:    string
  image?:       string
  description:  string
  category:     IngredientCategory
  availability: StoreAvailability[]
  substitutes:  string[]
  ecoNotes?:    string
  storageNotes?: string
  commonIn:     string[]
}

// ─── Meal Plan Types ──────────────────────────────────────────────────────────

export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday'

export interface MealSlotData {
  recipeId: string | null
  servings: number
  notes?:   string
}

export interface DayPlan {
  breakfast: MealSlotData
  lunch:     MealSlotData
  dinner:    MealSlotData
  snack?:    MealSlotData
}

export interface WeeklyMealPlan {
  id:        string
  weekStart: string
  days:      Record<DayOfWeek, DayPlan>
  createdAt: string
  updatedAt: string
}

export interface ShoppingListItem {
  ingredientId: string
  name:         string
  totalAmount:  number
  unit:         string
  checked:      boolean
  recipes:      string[]
}

// ─── User Preferences ────────────────────────────────────────────────────────

export interface UserPreferences {
  dietaryFilters: DietTag[]
  defaultRegion:  Region
  favoriteIds:    string[]
  savedPlanIds:   string[]
}

// ─── Eco Tip ──────────────────────────────────────────────────────────────────

export interface EcoTip {
  id:          string
  title:       string
  description: string
  icon:        string
  category:    'food-waste' | 'sourcing' | 'cooking' | 'packaging' | 'seasonal'
}

export interface SeasonalIngredient {
  name:   string
  months: number[]
  region: Region
  tip:    string
}

// ─── Store ────────────────────────────────────────────────────────────────────

export interface Supermarket {
  id:      string
  name:    string
  region:  Region
  type:    'supermarket' | 'asian-grocery' | 'market' | 'online'
  website?: string
  notes?:  string
}

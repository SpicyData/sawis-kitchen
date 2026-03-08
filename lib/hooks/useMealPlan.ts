'use client'

import { useState, useCallback } from 'react'
import { WeeklyMealPlan, DayOfWeek, MealSlotData, ShoppingListItem } from '@/lib/types'
import { recipes, getRecipeById } from '@/lib/data/recipes'
import { useLocalStorage } from './useLocalStorage'

const DAYS: DayOfWeek[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']

const emptySlot = (): MealSlotData => ({ recipeId: null, servings: 1 })

const emptyPlan = (weekStart: string): WeeklyMealPlan => ({
  id: `plan-${weekStart}`,
  weekStart,
  days: Object.fromEntries(
    DAYS.map(day => [
      day,
      { breakfast: emptySlot(), lunch: emptySlot(), dinner: emptySlot() },
    ])
  ) as WeeklyMealPlan['days'],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
})

const getMondayOfWeek = (date: Date): string => {
  const d = new Date(date)
  const day = d.getDay()
  const diff = d.getDate() - day + (day === 0 ? -6 : 1)
  d.setDate(diff)
  return d.toISOString().split('T')[0]
}

export function useMealPlan() {
  const [currentWeekStart, setCurrentWeekStart] = useState(() =>
    getMondayOfWeek(new Date())
  )
  const [plans, setPlans] = useLocalStorage<Record<string, WeeklyMealPlan>>('sawis_meal_plans', {})

  const currentPlan = plans[currentWeekStart] ?? emptyPlan(currentWeekStart)

  const savePlan = useCallback(
    (plan: WeeklyMealPlan) => {
      setPlans(prev => ({
        ...prev,
        [plan.weekStart]: { ...plan, updatedAt: new Date().toISOString() },
      }))
    },
    [setPlans]
  )

  const assignRecipe = useCallback(
    (day: DayOfWeek, mealType: 'breakfast' | 'lunch' | 'dinner', recipeId: string, servings = 1) => {
      const updated = {
        ...currentPlan,
        days: {
          ...currentPlan.days,
          [day]: {
            ...currentPlan.days[day],
            [mealType]: { recipeId, servings },
          },
        },
      }
      savePlan(updated)
    },
    [currentPlan, savePlan]
  )

  const removeRecipe = useCallback(
    (day: DayOfWeek, mealType: 'breakfast' | 'lunch' | 'dinner') => {
      const updated = {
        ...currentPlan,
        days: {
          ...currentPlan.days,
          [day]: {
            ...currentPlan.days[day],
            [mealType]: emptySlot(),
          },
        },
      }
      savePlan(updated)
    },
    [currentPlan, savePlan]
  )

  const clearWeek = useCallback(() => {
    savePlan(emptyPlan(currentWeekStart))
  }, [currentWeekStart, savePlan])

  const changeWeek = useCallback((direction: 'prev' | 'next') => {
    const current = new Date(currentWeekStart)
    current.setDate(current.getDate() + (direction === 'next' ? 7 : -7))
    setCurrentWeekStart(getMondayOfWeek(current))
  }, [currentWeekStart])

  const generateShoppingList = useCallback((): ShoppingListItem[] => {
    const ingredientMap = new Map<string, ShoppingListItem>()

    DAYS.forEach(day => {
      const dayPlan = currentPlan.days[day];
      (['breakfast', 'lunch', 'dinner'] as const).forEach(mealType => {
        const slot = dayPlan[mealType]
        if (!slot.recipeId) return
        const recipe = getRecipeById(slot.recipeId)
        if (!recipe) return

        recipe.ingredients.forEach(ing => {
          const key = ing.ingredientId
          const scaledAmount = ing.amount * slot.servings
          if (ingredientMap.has(key)) {
            const existing = ingredientMap.get(key)!
            existing.totalAmount += scaledAmount
            if (!existing.recipes.includes(recipe.title)) {
              existing.recipes.push(recipe.title)
            }
          } else {
            ingredientMap.set(key, {
              ingredientId: key,
              name: ing.name,
              totalAmount: scaledAmount,
              unit: ing.unit,
              checked: false,
              recipes: [recipe.title],
            })
          }
        })
      })
    })

    return Array.from(ingredientMap.values()).sort((a, b) => a.name.localeCompare(b.name))
  }, [currentPlan])

  const [shoppingChecked, setShoppingChecked] = useLocalStorage<Record<string, boolean>>(
    `sawis_shopping_${currentWeekStart}`,
    {}
  )

  const toggleShoppingItem = (ingredientId: string) => {
    setShoppingChecked(prev => ({ ...prev, [ingredientId]: !prev[ingredientId] }))
  }

  const getWeekNutrition = () => {
    let total = { calories: 0, protein: 0, carbs: 0, fat: 0 }
    DAYS.forEach(day => {
      const dayPlan = currentPlan.days[day];
      (['breakfast', 'lunch', 'dinner'] as const).forEach(mealType => {
        const slot = dayPlan[mealType]
        if (!slot.recipeId) return
        const recipe = getRecipeById(slot.recipeId)
        if (!recipe) return
        total.calories += recipe.nutrition.calories * slot.servings
        total.protein  += recipe.nutrition.protein  * slot.servings
        total.carbs    += recipe.nutrition.carbs    * slot.servings
        total.fat      += recipe.nutrition.fat      * slot.servings
      })
    })
    return total
  }

  return {
    currentPlan,
    currentWeekStart,
    assignRecipe,
    removeRecipe,
    clearWeek,
    changeWeek,
    generateShoppingList,
    shoppingChecked,
    toggleShoppingItem,
    getWeekNutrition,
    DAYS,
  }
}

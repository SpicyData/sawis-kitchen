'use client'

import { useState, useMemo } from 'react'
import { Recipe, DietTag, MealType, DifficultyLevel } from '@/lib/types'

interface FilterState {
  search: string
  dietTags: DietTag[]
  mealTypes: MealType[]
  difficulty: DifficultyLevel | null
  maxTime: number | null
  sortBy: 'newest' | 'quickest' | 'rating' | 'ecoScore'
}

const defaultFilters: FilterState = {
  search: '',
  dietTags: [],
  mealTypes: [],
  difficulty: null,
  maxTime: null,
  sortBy: 'newest',
}

export function useRecipeFilter(allRecipes: Recipe[]) {
  const [filters, setFilters] = useState<FilterState>(defaultFilters)

  const filteredRecipes = useMemo(() => {
    let result = [...allRecipes]

    // Search filter
    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(r =>
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.titleThai?.toLowerCase().includes(q) ||
        r.region.toLowerCase().includes(q)
      )
    }

    // Diet tag filter
    if (filters.dietTags.length > 0) {
      result = result.filter(r =>
        filters.dietTags.every(tag => r.dietTags.includes(tag))
      )
    }

    // Meal type filter
    if (filters.mealTypes.length > 0) {
      result = result.filter(r =>
        filters.mealTypes.some(mt => r.mealType.includes(mt))
      )
    }

    // Difficulty filter
    if (filters.difficulty) {
      result = result.filter(r => r.difficulty === filters.difficulty)
    }

    // Max time filter
    if (filters.maxTime) {
      result = result.filter(r => r.totalTimeMins <= filters.maxTime!)
    }

    // Sort
    switch (filters.sortBy) {
      case 'quickest':
        result.sort((a, b) => a.totalTimeMins - b.totalTimeMins)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'ecoScore':
        result.sort((a, b) => b.ecoScore - a.ecoScore)
        break
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }

    return result
  }, [allRecipes, filters])

  const setSearch = (search: string) => setFilters(prev => ({ ...prev, search }))

  const toggleDietTag = (tag: DietTag) => {
    setFilters(prev => ({
      ...prev,
      dietTags: prev.dietTags.includes(tag)
        ? prev.dietTags.filter(t => t !== tag)
        : [...prev.dietTags, tag],
    }))
  }

  const toggleMealType = (mt: MealType) => {
    setFilters(prev => ({
      ...prev,
      mealTypes: prev.mealTypes.includes(mt)
        ? prev.mealTypes.filter(t => t !== mt)
        : [...prev.mealTypes, mt],
    }))
  }

  const setDifficulty = (d: DifficultyLevel | null) =>
    setFilters(prev => ({ ...prev, difficulty: d }))

  const setMaxTime = (t: number | null) =>
    setFilters(prev => ({ ...prev, maxTime: t }))

  const setSortBy = (s: FilterState['sortBy']) =>
    setFilters(prev => ({ ...prev, sortBy: s }))

  const resetFilters = () => setFilters(defaultFilters)

  const activeFilterCount =
    filters.dietTags.length +
    filters.mealTypes.length +
    (filters.difficulty ? 1 : 0) +
    (filters.maxTime ? 1 : 0)

  return {
    filteredRecipes,
    filters,
    setSearch,
    toggleDietTag,
    toggleMealType,
    setDifficulty,
    setMaxTime,
    setSortBy,
    resetFilters,
    activeFilterCount,
  }
}

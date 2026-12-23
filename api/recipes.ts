import type { RecipesResponse } from "@/types/recipe"

const BASE_URL = 'https://v2.api.noroff.dev'


export default async function fetchAllRecipes(): Promise<RecipesResponse | undefined> {
    'use cache'

    try{
        const res = await fetch(`${BASE_URL}/recipe-book/recipes?_owner=true&_comments=true`)

        if(!res.ok){
            throw new Error(`HTTP-error! Status: ${res.status}`)
        }

        const data: RecipesResponse = await res.json()
        
        return data
    } catch(err){
        console.error(`Error fetching recipes:`, err)
        throw err
    }
}
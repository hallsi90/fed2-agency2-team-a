
interface Recipe{
    id: string,
    title: string,
    description: string,
    prepTime: number,
    cookTime: number,
    servings: number,
    difficulty: string,
    category: string,
    ingredients: {
            name: string,
            unit: string,
            quantity: number
        }[],
    instructions: string[],
    tags: string[],
    image: {
        url: string,
        alt: string
    } | null,
    owner: {
        name: string,
        email: string,
        bio: string | null,
        avatar: {
            url: string,
            alt: string
        },
        banner: {
            url: string,
            alt: string
        }, 
    }
    ,
    created: string,
    updated: string,
    comments: {
        id: string,
        text: string,
        author: {
            name: string,
            email: string,
            bio: string | null,
            avatar: {
                url: string,
                alt: string
            },
            banner: {
                url: string,
                alt: string
            }
        },
        created: string,
        updated: string
    }[],
    _count: {
        favorites: number
    }
}



export interface RecipesResponse{
    data: Recipe[];
    meta: {
        isFirstPage: boolean,
        isLastPage: boolean,
        currentPage: number,
        previousPage: number | null,
        nextPage: number | null,
        pageCount: number,
        totalCount: number
    }
}
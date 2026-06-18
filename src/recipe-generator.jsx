import { useState } from 'react';
import Ingredient from './ingredient.jsx';
import { GoogleGenAI } from "@google/genai";
import Display from './display.jsx';

export default function RecipeGen() {
    const [ingredients,setIngredients] = useState([]);
    const [response,setResponse] = useState('');
    const [loading, setLoading] = useState(false);
    
    const addIngredient = () => {
        const currentIng = [...ingredients,''];
        setIngredients(currentIng);
    }

    const handleChange = (e,index) => {
        const ingredient = e.target.value;
        const currentIng = [...ingredients];
        currentIng[index] = ingredient;
        setIngredients(currentIng);

    }

    const removeItem = (index) => {
        const currentIng = [...ingredients];
        currentIng.splice(index,1);
        setIngredients(currentIng);
    }
    
    const generate = async () => {
        setLoading(true);

        const genAI = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });
        
        const ingredientsList = ingredients.join(', ');
        const prompt = `Create a recipe using: ${ingredientsList}. Return ONLY JSON with: title, prepTime, ingredients (array), instructions (array).`;

        try {
            
            const response = await genAI.models.generateContent({
                model: "gemini-2.5-flash", 
                contents: prompt,
            });
            
            const text = response.text;
            const cleanedText = text.replace(/```json/g, '').replace(/```/g, '');
            const recipeData = JSON.parse(cleanedText);
            
            setResponse(recipeData);
        } catch (error) {
            console.error("Error generating recipe:", error);
        } finally {
            setLoading(false);
        }
    };

    return(
        <div className="recipe-wrapper">

            <div className='recipe'>
                <div className='ingredients'>
                    {ingredients.map(
                        (ingredient, index) => <Ingredient key={index} ingredient={ingredient} onChange={(e) => handleChange(e,index)} remove={() => removeItem(index)} />
                    )}
                </div>

                <button className='add-btn' onClick={addIngredient} >
                    <svg className="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 7.757v8.486M7.757 12h8.486M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
                    </svg>
                </button>
            </div>
            

            <button className='generate' onClick={generate} disabled={loading || ingredients.length === 0}>
                {loading? (
                    <span className="loading-container">
                        <svg className="spinner" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Thinking up a recipe...
                    </span>
                ) : ('generate recipe')
                }
            </button>

            <Display response={response} />
        </div>
    )
}


export default function Response({response}) {
    
    if (!response) return null;

    return (
        <div className="display">
            <h2>{response.title}</h2>
            <p><strong>Prep Time:</strong> {response.prepTime}</p>
            
            <h3>Ingredients</h3>
            <ul>
                {response.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
            </ul>
            
            <h3>Instructions</h3>
            <ol>
                {response.instructions.map((step, i) => <li key={i}>{step}</li>)}
            </ol>
        </div>
    )
    
}
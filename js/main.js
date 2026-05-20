var meals = [
    // meal  1
    {
        name: "Spaghetti Bolognese",
        img: "meal1.jfif",
        description: "Classic Italian pasta with rich meat sauce",
        rate: 4.6,
        reviews: "(1200 reviews)",
        prepTime: "20 mins",
        cookTime: "60 mins",
        servings: "4 people",
        difficulty: "Medium",
        nationality: "Italian",

        isExtended: true,

        ingredients: [
            "400g ground beef",
            "2 cups tomato sauce",
            "1 onion, chopped",
            "2 cloves garlic",
            "Spaghetti pasta",
            "Olive oil",
            "Salt & pepper"
        ],

        instructions: [
            "Cook pasta until al dente",
            "Sauté onion and garlic",
            "Add ground beef and cook",
            "Pour tomato sauce and simmer",
            "Serve over pasta"
        ],

        nutrition: [
            {
                name: "Calories",
                icon: "fa-fire",
                value: "720 kcal"
            },
            {
                name: "Protein",
                icon: "fa-dumbbell",
                value: "35 g"
            },
            {
                name: "Carbohydrates",
                icon: "fa-wheat-alt",
                value: "85 g"
            },
            {
                name: "Fat",
                icon: "fa-droplet",
                value: "25 g"
            },
            {
                name: "Fiber",
                icon: "fa-seedling",
                value: "6 g"
            },
            {
                name: "Sodium",
                icon: "fa-cube",
                value: "900 mg"
            }
        ],

        ChefsTips: [
            "Let sauce simmer longer for richer flavor",
            "Use fresh basil for aroma" ,
            "Let sauce simmer longer for richer flavor" ,
            "Use fresh basil for aroma"
        ]
    },

    // meal  2

    {
        name: "Chicken Caesar Salad",
        img: "meal2.jfif",
        description: "Fresh salad with grilled chicken and creamy dressing",
        rate: 4.3,
        reviews: "(540 reviews)",
        prepTime: "15 mins",
        cookTime: "10 mins",
        servings: "2 people",
        difficulty: "Easy",
        nationality: "Italian-American",

        isExtended: false,

        ingredients: [
            "Chicken breast",
            "Romaine lettuce",
            "Caesar dressing",
            "Parmesan cheese",
            "Croutons"
        ],

        instructions: [
            "Grill chicken",
            "Chop lettuce",
            "Mix all ingredients",
            "Add dressing and serve"
        ],

        nutrition: [
            {
                name: "Calories",
                icon: "fa-fire",
                value: "420 kcal"
            },
            {
                name: "Protein",
                icon: "fa-dumbbell",
                value: "40 g"
            },
            {
                name: "Carbohydrates",
                icon: "fa-wheat-alt",
                value: "18 g"
            },
            {
                name: "Fat",
                icon: "fa-droplet",
                value: "18 g"
            },
            {
                name: "Fiber",
                icon: "fa-seedling",
                value: "3 g"
            },
            {
                name: "Sodium",
                icon: "fa-cube",
                value: "700 mg"
            }
        ],

        ChefsTips: [
            "Grill chicken with lemon for better taste" ,
            "Let sauce simmer longer for richer flavor" ,
"Grill chicken with lemon for better taste" ,
            "Let sauce simmer longer for richer flavor"
        ]
    },
    // meal  3

    {
        name: "Beef Stew",
        img: "meal3.jfif",
        description: "Slow-cooked beef with vegetables in rich gravy",
        rate: 4.8,
        reviews: "(980 reviews)",
        prepTime: "25 mins",
        cookTime: "120 mins",
        servings: "5 people",
        difficulty: "Hard",
        nationality: "French",

        isExtended: true,

        ingredients: [
            "Beef chunks",
            "Potatoes",
            "Carrots",
            "Onions",
            "Beef stock",
            "Tomato paste"
        ],

        instructions: [
            "Brown beef",
            "Add vegetables",
            "Pour stock",
            "Simmer for 2 hours"
        ],

        nutrition: [
            {
                name: "Calories",
                icon: "fa-fire",
                value: "850 kcal"
            },
            {
                name: "Protein",
                icon: "fa-dumbbell",
                value: "55 g"
            },
            {
                name: "Carbohydrates",
                icon: "fa-wheat-alt",
                value: "60 g"
            },
            {
                name: "Fat",
                icon: "fa-droplet",
                value: "35 g"
            },
            {
                name: "Fiber",
                icon: "fa-seedling",
                value: "8 g"
            },
            {
                name: "Sodium",
                icon: "fa-cube",
                value: "1100 mg"
            }
        ],

        ChefsTips: [
            "Cook low and slow for tender meat" ,
            "Grill chicken with lemon for better taste"  ,
            "Grill chicken with lemon for better taste" 
        ]
    },
    // meal  4

    {
        name: "Avocado Toast",
        img: "meal4.jfif",
        description: "Simple and healthy breakfast toast with avocado",
        rate: 4.2,
        reviews: "(300 reviews)",
        prepTime: "5 mins",
        cookTime: "5 mins",
        servings: "1 person",
        difficulty: "Easy",
        nationality: "American",

        isExtended: false,

        ingredients: [
            "Bread slices",
            "Avocado",
            "Salt",
            "Lemon juice",
            "Chili flakes"
        ],

        instructions: [
            "Toast bread",
            "Mash avocado",
            "Spread and season"
        ],

        nutrition: [
            {
                name: "Calories",
                icon: "fa-fire",
                value: "250 kcal"
            },
            {
                name: "Protein",
                icon: "fa-dumbbell",
                value: "6 g"
            },
            {
                name: "Carbohydrates",
                icon: "fa-wheat-alt",
                value: "28 g"
            },
            {
                name: "Fat",
                icon: "fa-droplet",
                value: "15 g"
            },
            {
                name: "Fiber",
                icon: "fa-seedling",
                value: "7 g"
            },
            {
                name: "Sodium",
                icon: "fa-cube",
                value: "300 mg"
            }
        ],

        ChefsTips: [
            "Use ripe avocado only" ,
            "Grill chicken with lemon for better taste"  ,
            "Use ripe avocado only" 
        ]
    },
    // meal  5
    {
        name: "Chicken Curry",
        img: "meal5.jfif",
        description: "Spicy and creamy chicken curry with Indian spices",
        rate: 4.7,
        reviews: "(1500 reviews)",
        prepTime: "30 mins",
        cookTime: "40 mins",
        servings: "4 people",
        difficulty: "Medium",
        nationality: "Indian",

        isExtended: true,

        ingredients: [
            "Chicken pieces",
            "Onion",
            "Tomatoes",
            "Garlic",
            "Ginger",
            "Curry spices",
            "Coconut milk"
        ],

        instructions: [
            "Sauté onions and spices",
            "Add chicken",
            "Add tomatoes and simmer",
            "Finish with coconut milk"
        ],

        nutrition: [
            {
                name: "Calories",
                icon: "fa-fire",
                value: "680 kcal"
            },
            {
                name: "Protein",
                icon: "fa-dumbbell",
                value: "45 g"
            },
            {
                name: "Carbohydrates",
                icon: "fa-wheat-alt",
                value: "50 g"
            },
            {
                name: "Fat",
                icon: "fa-droplet",
                value: "28 g"
            },
            {
                name: "Fiber",
                icon: "fa-seedling",
                value: "5 g"
            },
            {
                name: "Sodium",
                icon: "fa-cube",
                value: "950 mg"
            }
        ],

        ChefsTips: [
            "Toast spices before cooking for deeper flavor"
            , "Use ripe avocado only" 
            ,"Use ripe avocado only" 
        ]
    }
];


var mealName = document.getElementById('mealName')
var mealDescription = document.getElementById('mealDescription')
var mealRate = document.getElementById('mealRate')
var mealReviews = document.getElementById('mealReviews')
var mealCookTime = document.getElementById('mealCookTime')
var mealPrepTime = document.getElementById('mealPrepTime')
var mealServings = document.getElementById('mealServings')
var mealDifficulty = document.getElementById('mealDifficulty')
var mealNationality = document.getElementById('mealNationality')
var mealIngredients = document.getElementById('mealIngredients')
var mealInstructions = document.getElementById('mealInstructions')
var mealImg = document.getElementById('mealImg')
var mealNutritions = document.getElementById('mealNutritions')
var mealTips = document.getElementById('mealTips')
var isExtended=document.getElementById('isExtended')

var randomIndex, oldIndex
var currentMeal

function randomize() {
    do {
        randomIndex = Math.floor(Math.random() * meals.length)

    } while (randomIndex == oldIndex);
    oldIndex == randomIndex
    currentMeal= meals[randomIndex]
    mealName.innerHTML = currentMeal.name
    mealDescription.innerHTML = currentMeal.description
    mealRate.innerHTML = currentMeal.rate
    mealReviews.innerHTML = currentMeal.reviews
    mealPrepTime.innerHTML = currentMeal.prepTime
    mealCookTime.innerHTML = currentMeal.cookTime
    mealServings.innerHTML = currentMeal.servings
    mealDifficulty.innerHTML = currentMeal.difficulty
    mealNationality.innerHTML = currentMeal.nationality
    mealImg.src = `images/${currentMeal.img}  `
    displayIngredients();
    displayInstructions();
    displayNutritions();
    displayTips();
    displayAlert();

}
function displayIngredients() {
    var cartona = ''
    for (var i = 0; i < currentMeal.ingredients.length; i++) {
        cartona += `
    <div class="p-2 d-flex mb-2 align-items-center gap-2">
                                        <span style="width: 20px;height: 20px;"
                                            class="bg-danger d-flex justify-content-center align-items-center bg-opacity-75 fw-bold text-white rounded-5 p-4 fs-3">

                                            ${i + 1}
                                        </span>
                                        <p class="mb-0 text-muted fs-4">${currentMeal.ingredients[i]}</p>

                                    </div>
    
    `




    }
    mealIngredients.innerHTML = cartona;
}


function displayInstructions() {
    var cartona = ''
    
    for (var i = 0; i < currentMeal.instructions.length; i++) {
        cartona += `
    

                                    <div class="p-2 d-flex mb-2 align-items-center gap-2">
                                        <span style="width: 20px;height: 20px;"
                                            class="bg-danger d-flex justify-content-center align-items-center bg-opacity-75 fw-bold text-white rounded-4  p-4 fs-3">

                                          ${i + 1}
                                        </span>
                                        <p class="mb-0 text-muted fs-4">${currentMeal.instructions[i]}</p>

                                    </div>
    
    `




    }
    mealInstructions.innerHTML = cartona;
}



function displayNutritions() {
    var cartona = ''
    
    for (var i = 0; i < currentMeal.nutrition.length; i++) {
        cartona += `
    

                                     <div class="col-12 col-md-6">
                                        <div
                                            class="d-flex justify-content-between align-items-center nutrition rounded-4 p-3">

                                            <div class="d-flex align-items-center gap-4">
                                                <i class="fa-solid ${currentMeal.nutrition[i].icon} fa-lg p-3  nutrition-icon"
                                                    style="color: rgba(253, 64, 43); background-color: rgba(255, 237, 212);"></i>

                                                <p class="m-0">${currentMeal.nutrition[i].name}</p>
                                            </div>

                                            <span class="fw-bold">${currentMeal.nutrition[i].value}</span>

                                        </div>
                                    </div>
    
    `




    }
    mealNutritions.innerHTML = cartona;
}




function displayTips() {
    var cartona = ''
    
    for (var i = 0; i < currentMeal.ChefsTips.length; i++) {
        cartona += `
    

                                    <div class="chef-tip-item">
                                    <i class="fa-solid fa-circle-check"></i>
                                    <p>${currentMeal.ChefsTips[i]}</p>
                                </div>
    
    `




    }
    mealTips.innerHTML = cartona;
}


function displayAlert(){
    var cartona = `
    <div
                                class="alert alert-danger d-flex flex-row border-start border-0 border-danger border-5 align-items-center gap-4 rounded-4">
                                <i class="fa-solid fa-triangle-exclamation fa-xl" style="color: rgb(215, 9, 9);"></i>
                                <div>
                                    <h5>Extended Preparation Time</h5>
                                    <p>This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
                                </div>
                            </div>

                        </div>
    
    `
   


isExtended.innerHTML=currentMeal.isExtended? cartona:""
}
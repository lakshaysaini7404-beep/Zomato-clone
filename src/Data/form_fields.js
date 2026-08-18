export const fields = [
    {
        type:"select",
        name:"help",
        options:["I have an issue with my Zomato order.","My Zomato app is not working.","I want to share feedback or a suggestion."]
    },
    {
        type:"text",
        name:"username",
        placeholder:"Enter your name       "
    },
    {
        type:"email",
        name:"email",
        placeholder:"Enter your email"
    },
    {
        type:"tel",
        name:"phone",
        placeholder:"Mobile Number (Optional)"
    },
    {
        type:"textarea",
        name:"feedback",
        placeholder:"Type text..."
    }
]
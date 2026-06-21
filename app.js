// // object :key value Pair
// var obj = {
//     name: "asad",
//     "email": "abc@gmail.com",
//     issubscribe: false
// }

// console.log(obj["name"]) //access any key
// console.log(obj.issubscribe)

// obj["address"]="smit hyderabad"  //add new key
// console.log(obj)

// delete obj["email"] //delete any key
// console.log(obj)


// obj["email"]="check@gmail.com" //update any key value
// console.log(obj)


// DOM 

// array of object
// var std1 ={

// }
// var std2={

// }
// var a =[1,2,3]

// var stdList = [
//     {
//         name:"Ali",
//         email:"ali@gmail.com",
//         password:"Abc123"
//     },
//      {
//         name:"omer",
//         email:"omer@gmail.com",
//         password:"Abc123"
//     },
//      {
//         name:"saqib",
//         email:"saqib@gmail.com",
//         password:"Abc123"
//     }
// ]
// console.log(stdList)
// console.log(stdList[1]["name"])


// mcqs based


/*===================== practiced =======================*/ 



// var obj = {
//     name:"Saqib",
//     email:"Saqib@gmail.com",
//     password:"Saqib@"
// }

// // console.log(obj)

// // console.log(obj.password)

// // delete obj ["email"]
// // console.log(obj)

// obj["email"]="hello@gamil.com",
// console.log(obj)

/*===========================================*/


// var stdList = [
//     {
//         name:"Ali",
//         email:"ali@gmail.com",
//         password:"Abc123"
//     },
//      {
//         name:"omer",
//         email:"omer@gmail.com",
//         password:"Abc123"
//     },
//      {
//         name:"saqib",
//         email:"saqib@gmail.com",
//         password:"Abc123"
//     }
// ]

// console.log(stdList)


/*=================================================*/



// var stdList = [
//     {
//         name: "Ali",
//         email: "ali@gmail.com",
//         password: "Abc123"
//     },
//     {
//         name: "omer",
//         email: "omer@gmail.com",
//         password: "Abc123"
//     },
//     {
//         name: "saqib",
//         email: "saqib@gmail.com",
//         password: "Abc123"
//     },
//      {
//         name: "saqib",
//         email: "saqib@gmail.com",
//         password: "Abc123"
//     },
//      {
//         name: "saqib",
//         email: "saqib@gmail.com",
//         password: "Abc123"
//     }
// ]
// // console.log(stdList)
// // console.log(stdList[1]["name"])

// var show = document.getElementById("showData")

// function ShowData() {
//     for (var i = 0; i < stdList.length; i++) {
//         var maindiv = document.createElement("div") //div tag create 
//         var h1 = document.createElement("h1") //h1 tag create

//         var text1 = document.createTextNode(stdList[i].name) //text insert
//          h1.appendChild(text1)


//         var b = document.createElement("b")
//         var text2 = document.createTextNode(stdList[i].email)
//         b.appendChild(text2)
       
//         maindiv.appendChild(h1)
//         maindiv.appendChild(b)
//         show.appendChild(maindiv)
//     }

// }

// ShowData()




/*==================================================*/







// var show = document.getElementById("showData")

// function ShowData() {
//     for (var i = 0; i < stdList.length; i++) {
//         var maindiv = document.createElement("div") //div tag create 
        
//         var h1 = document.createElement("h1") //h1 tag create
//         var text1 = document.createTextNode(stdList[i].name) //text insert
//          h1.appendChild(text1)
//         var b = document.createElement("b")
//         var text2 = document.createTextNode(stdList[i].email)
//         b.appendChild(text2)
//         maindiv.appendChild(h1)
//         maindiv.appendChild(b)
//         show.appendChild(maindiv)
//     }
// }

// ShowData()

// // mcqs based



/*=========================================================== */


var ecomData =[
    {
        name:"Burger",
        category :"Fast Food",
        price:350,
        image :"https://i.ytimg.com/vi/jwhSPcRj3yU/sddefault.jpg"
    },
     {
        name:"Zinger Burger",
        category :"Fast Food",
        price:750,
        image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3Bib9JffLfHlGGbQIFnnIIP4RaHN7peEAHw&s"
    },
     {
        name:"Zinger Burger Deal",
        category :"Fast Food",
        price:1050,
        image :"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2jZ7ZxvKAG4kTI8FMU_7ERxczQOUbR9g4JA&s"
    }, 
     {
        name:"desi Food Deal",
        category :"Desi Food",
        price:2000,
        image :"https://miro.medium.com/v2/resize:fit:1400/1*T6oQO4NCWQI9aCVGzx4IiQ.jpeg"
    }, 
       {
        name:"desi Food Deal",
        category :"Desi Food",
        price:2000,
        image :"https://miro.medium.com/v2/resize:fit:1400/1*T6oQO4NCWQI9aCVGzx4IiQ.jpeg"
    }, 
     {
        name:"coffee",
        category :"coffee",
        price:2000,
        image :"https://miro.medium.com/v2/resize:fit:1400/1*T6oQO4NCWQI9aCVGzx4IiQ.jpeg"
    }, 
     {
        name:"tea",
        category :"Tea",
        price:2000,
        image :"https://miro.medium.com/v2/resize:fit:1400/1*T6oQO4NCWQI9aCVGzx4IiQ.jpeg"
    }, 
]
 var show = document.getElementById("showData")
function showEcomCard(name){
    console.log(name)
    show.innerHTML=""
    for(var i=0;i<ecomData.length;i++){
        if(ecomData[i].category==name || name=="All"){
             var createDiv = document.createElement("div")
        var image = document.createElement("img")
        image.setAttribute("src",ecomData[i].image)

        var h3 = document.createElement("h3")
        var text1 = document.createTextNode(ecomData[i].name)
        h3.appendChild(text1)

         var price = document.createElement("h5")
        price.innerText="Rs : "+ecomData[i].price

        createDiv.appendChild(image)
        createDiv.appendChild(h3)
        createDiv.appendChild(price)
       
        show.appendChild(createDiv)
        }
       
    }
}

showEcomCard("All")

var categoryName =["All","Fast Food","Desi Food","coffee","Tea"]
var btns = document.getElementById("btns")
for(var i=0;i<categoryName.length;i++){
    console.log(categoryName[i])
    var btn = document.createElement("button")
    btn.innerText=categoryName[i]
    btn.style.width="150px"
    btn.style.margin="3px"
    btn.style.height="50px"
    btn.setAttribute("onclick",`showEcomCard('${categoryName[i]}')`)
    btns.appendChild(btn)


}






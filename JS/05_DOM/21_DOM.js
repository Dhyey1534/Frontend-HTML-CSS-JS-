//  DOM : Document Object Model
//  DOM (Document Object Model) is a programming interface for web documents.
//  It represents the HTML page as a tree structure of objects, so JavaScript can access and manipulate the content, structure, and style of a webpage.

//  Example :
//  <html>
//   <body>
//      <h1>Hello</h1>
//      <p>Welcome</p>
//    </body>
//  </html>

//  Document
//   └── html
//        └── body
//             ├── h1
//             └── p

// Selectors in DOM

    const ele1 = document.getElementById("id"); // single element
    const ele2 = document.getElementsByClassName("class-name"); // HTML collection
    const ele3 = document.getElementsByTagName("tag-name") // HTML Collection
    const ele4 = document.getElementsByName("attribute-name") // NodeList
    const ele5 = document.querySelector(".box"); // single element (first element only)
    const ele6 = document.querySelectorAll("div2"); // it will return nodelist

    // HTML collection and Nodelist can not be used as Array only.
    // TO iterate over nodelist there is forEach loop.
    // but to iterate over HTML collection first we have to convert it into array by using Array.from() method
    document.querySelector("#heading");
    document.querySelector(".text");
    document.querySelector("ul li");
    document.querySelector("li.selected");
    document.querySelector("li:first-child");
    document.querySelector('input[disabled]');
    document.querySelector(".card.active");

    // We can use querySelector in ja as it is used in css only.

    document.querySelector("#box").innerText; // visible content (Use when you care more about visible content)
    document.querySelector("#box").textContent; // all text inside HTML element (Hidden text included) : safest and fastest
    document.querySelector("#box").innerHTML; // HTML content inside an element. : when you want to insert HTML element


// Element Selection and traversing

    const parent = document.querySelector('.parent')
    console.log(parent);
    console.log(parent.children);
    console.log(parent.children[1].innerHTML);

    for (let i = 0; i < parent.children.length; i++) {
         console.log(parent.children[i].innerHTML);
        
    }
    parent.children[1].style.color = "orange"
    console.log(parent.firstElementChild);
    console.log(parent.lastElementChild);

    const dayOne = document.querySelector('.day')
    console.log(dayOne);
    console.log(dayOne.parentElement);
    console.log(dayOne.nextElementSibling);

    console.log("NODES: ", parent.childNodes);

// Creating new element in HTML using DOM

    const div = document.createElement('div')
    console.log(div);
    div.className = "main"
    div.id = Math.round(Math.random() * 10 + 1)
    div.setAttribute("title", "generated title")
    div.style.backgroundColor = "green"
    div.style.padding = "12px"
    // div.innerText = "Chai aur code"
    const addText = document.createTextNode("Chai aur code")
    div.appendChild(addText)

    document.body.appendChild(div)

// Edit and remove HTML element
    
    function addLanguage(langName){
        const li = document.createElement('li');
        li.innerHTML = `${langName}`
        document.querySelector('.language').appendChild(li)
    }
    addLanguage("python")
    addLanguage("typescript")

    function addOptiLanguage(langName){
        const li = document.createElement('li');
        li.appendChild(document.createTextNode(langName))
        document.querySelector('.language').appendChild(li)
    }
    addOptiLanguage('golang')

    //Edit
    const secondLang = document.querySelector("li:nth-child(2)")
    console.log(secondLang);
    //secondLang.innerHTML = "Mojo"
    const newli = document.createElement('li')
    newli.textContent = "Mojo"
    secondLang.replaceWith(newli)

    //edit
    const firstLang = document.querySelector("li:first-child")
    firstLang.outerHTML = '<li>TypeScript</li>'

    //remove
    const lastLang = document.querySelector('li:last-child')
    lastLang.remove()
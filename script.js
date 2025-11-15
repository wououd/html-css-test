let title = document.querySelector('.tab-title');
let tabs = document.querySelectorAll('.tab-name');
let tabNum = document.querySelector('.tab-reference');
let listContainer = document.querySelector('.list'); 
let payment = [
    {id:"01",name:"Quote", list:[
        "Tradesperson agrees a quote with the customer upfront",
        "Tradesperson uploads quote to Lorem and sends it to the customer"
    ]},
    {id:"02",name:"Pay Fee", list:[
        "Tradesperson agrees a Pay Fee with the customer upfront",
        "Tradesperson uploads Pay Fee to Lorem and sends it to the customer"
    ]},
    {id:"03",name:"Complete Work", list:[
        "Tradesperson agrees a Complete Work with the customer upfront",
        "Tradesperson uploads Complete Work to Lorem and sends it to the customer"
    ]},
    {id:"04",name:"Rate", list:[
        "Tradesperson agrees a Rate with the customer upfront",
        "Tradesperson uploads Rate to Lorem and sends it to the customer"
    ]},
    {id:"05",name:"Release Fund", list:[
        "Tradesperson agrees a Release Fund with the customer upfront",
        "Tradesperson uploads Release Fund to Lorem and sends it to the customer"
    ]},
];

function changeText(tabText, clickedTab) {
    payment.forEach(p => {

        if (tabText === p.name) {

            title.textContent = p.name;
            tabNum.textContent = p.id;
            listContainer.innerHTML = "";

            p.list.forEach(item => {
                let textIcon = document.createElement("div");
                textIcon.classList.add("text-icon");

                let icon = document.createElement("span");
                icon.classList.add("icon-list");

                let text = document.createElement("span");
                text.classList.add("text-list");
                text.textContent = item;

                textIcon.appendChild(icon);
                textIcon.appendChild(text);

                listContainer.appendChild(textIcon);
            });
            tabs.forEach(t => t.parentElement.classList.remove('active-tab'));
            clickedTab.parentElement.classList.add('active-tab');
        }
    });
}

tabs.forEach(tab => {
    tab.addEventListener("click", () => changeText(tab.textContent, tab));
});

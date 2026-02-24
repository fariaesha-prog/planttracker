let thrivingList = [];
let strugglingList = [];

let total = document.getElementById("total");
let strugglingCount = document.getElementById("strugglingCount");
let thrivingCount = document.getElementById("thrivingCount"); 

const allFilterBtn = document.getElementById('all-filter-btn');
const thrivingFilterBtn = document.getElementById('thriving-filter-btn');
const strugglingFilterBtn = document.getElementById('struggling-filter-btn');

const allCardSection = document.getElementById('allCard');
console.log(allCardSection.children.length);

const mainContainer = document.querySelector('main');
console.log(mainContainer);
allFilterBtn.addEventListener('click', function(){
    alert("Click from add even")
})

function calculateCounts() {
    total.innerText = allCardSection.children.length;
    thrivingCount.innerText = thrivingList.length;
    strugglingCount.innerText = strugglingList.length;
}

calculateCounts();

function toggleStyle(id) {
    allFilterBtn.classList.remove('bg-black', 'text-white');
    thrivingFilterBtn.classList.remove('bg-black', 'text-white');
    strugglingFilterBtn.classList.remove('bg-black', 'text-white');

        allFilterBtn.classList.add('bg-gray-300', 'text-white');
    thrivingFilterBtn.classList.add('bg-gray-300', 'text-white');
    strugglingFilterBtn.classList.add('bg-gray-300', 'text-white');

    const selectedBtn = document.getElementById(id);

    selectedBtn.classList.remove('bg-gray-300', 'text-white');
    selectedBtn.classList.add('bg-black', 'text-white');
}
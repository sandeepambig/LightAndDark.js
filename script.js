const bodyCheckbox = document.querySelector("#full-dark-mode");
const containercheckbox = document.querySelector("#container-dark-mode");
const container = document.querySelector(".container");


const isFullDarkMode =JSON.parse(localStorage.getItem("fullDarkModeCheckbox"));
const isContainerDarkMode = JSON.parse(localStorage.getItem("containerDarkModeCheckbox"));

if(isFullDarkMode){
    bodyCheckbox.checked = true;
}
if(isContainerDarkMode){
    containercheckbox.checked = true;
}
changeFullDarkMode();
changeContainerDarkMode();
bodyCheckbox.addEventListener("change",()=>{

    changeFullDarkMode();
    changeContainerDarkMode();

});

function changeFullDarkMode(){

    if (bodyCheckbox.checked){
        document.body.classList.add("dark");
        localStorage.setItem("fullDarkModeCheckbox", true)
     }
     else{
        document.body.classList.remove("dark");
        localStorage.setItem("fullDarkModeCheckbox", false)
     }
 

}
function changeContainerDarkMode(){

    if (containercheckbox.checked){
        container.classList.add("dark");
        localStorage.setItem("containerDarkModeCheckbox", true);
     }
     else{
        container.classList.remove("dark");
        localStorage.setItem("containerDarkModeCheckbox", false);
     }
}
containercheckbox.addEventListener("change",changeContainerDarkMode)


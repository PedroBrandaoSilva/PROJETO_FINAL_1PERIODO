const tela = document.getElementsByTagName('html')
const buttonScrollUp = document.querySelector('.button-scroll-up')



addEventListener('scroll', () => {
    let position = window.scrollY
    console.log(position)
    if (position > 100) {

        console.log("maior que 100");
        buttonScrollUp.classList.add('button-scroll-up-show')
        


    }    else {
        console.log("menor que 100");
        buttonScrollUp.classList.remove('button-scroll-up-show')
}
})



function scrollUp() {
    tela[0].scrollIntoView({behavior: "smooth"})
}
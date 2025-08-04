const menuOpen = document.querySelector("#menu-open");   
// khai báo biến từ document .querySelector() để lấy element có id là menu-open
const menuClose = document.querySelector("#menu-close");
// khai báo biến từ document .quẻySelector () để lấy element có id là menu-closeclose
menuOpen.addEventListener("click" , () => {
    // thêm event listener vào element menuOpen "clickclick"
    document.body.classList.toggle("Show-menu-mobile");
    // khi click xong hiện ra show-menu-mobilemobile
})
menuClose.addEventListener("click" , () => menuOpen.click())   
// ngược lại 
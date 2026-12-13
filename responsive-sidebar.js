const sidebar = document.getElementById("sidebar");
const sidebarButton = document.querySelector(".sidebar-icon");
const sidebarClose = document.querySelector(".sidebar-icon-2");
const nav = document.querySelector("nav");
const main = document.querySelector("main");

sidebarClose.addEventListener('click', () => {
  sidebar.classList.remove('show');
  sidebarClose.classList.add('hide');
})

sidebarButton.addEventListener('click', () => {
  if (window.innerWidth > 970) {
    if (sidebar.classList != 'hide') {
      sidebar.classList.add('hide');
      document.body.classList.add('expand')
    }
    else {
      sidebar.classList.remove('hide');
    }
  }
  else if (window.innerWidth <= 970) {
    if (sidebar.classList != 'show') {
      sidebar.classList.add('show');
      sidebarClose.classList.remove('hide');
    }
    else {
      sidebar.classList.remove('show');
      sidebarClose.classList.add('hide');
    }
  }
})

main.addEventListener('click', () => {
  if (sidebar.className === 'show') {
    sidebar.classList.remove('show');
  }
})

if (window.innerWidth > 970 && sidebarClose.className != "sidebar-icon-2 hide") {
  sidebarClose.classList.add('hide');
}

window.addEventListener('resize', () => {
  if (window.innerWidth > 970 && sidebarClose.className != "sidebar-icon-2 hide") {
    sidebarClose.classList.add('hide');
  }
  else if (window.innerWidth <= 970 && sidebarClose.className === "sidebar-icon-2 hide") {
    sidebarClose.classList.remove('hide');
  }
})

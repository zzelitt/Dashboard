const themeSwitch = document.querySelector(".theme-switch")

const enableLightmode = () => {
  document.body.classList.add('light-mode')
}

const disableLightmode = () => {
  document.body.classList.remove('light-mode')
}

themeSwitch.addEventListener("click", () => {
  if (document.body.className === 'light-mode' || document.body.className === 'expand light-mode') {
    disableLightmode();
  }
  else {
    enableLightmode();
  }
})
